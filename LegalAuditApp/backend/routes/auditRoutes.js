const express = require('express');
const router = express.Router();
const multer = require('multer');
const Groq = require('groq-sdk');
const PDFParser = require("pdf2json");
const mammoth = require('mammoth');
const Audit = require('../models/Audit');
const User = require('../models/User');
const PiiSanitizer = require('../utils/piiSanitizer');

const upload = multer({ storage: multer.memoryStorage() });

const getUserId = (req) => {
    if (!req.user) return null;
    return req.user.id || req.user.userId || req.user._id;
};

router.get('/', async (req, res) => {
    try {
        const activeUserId = getUserId(req);
        if (!activeUserId) return res.status(401).json({ error: "Unauthorized user identity constraints." });

        const userAudits = await Audit.find({ userId: activeUserId }).sort({ createdAt: -1 });
        res.json(userAudits);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch audit log database list." });
    }
});

router.get('/analytics', async (req, res) => {
    try {
        const activeUserId = getUserId(req);
        if (!activeUserId) return res.status(401).json({ error: "Unauthorized user identity constraints." });

        const userAudits = await Audit.find({ userId: activeUserId });

        if (userAudits.length === 0) {
            return res.json({ totalAudits: 0, averageRiskScore: 0 });
        }

        let runningScoreSum = 0;
        userAudits.forEach(audit => {
            const a1 = audit.agentOne?.computedScore || 0;
            const a2 = audit.agentTwo?.computedScore || 0;
            const a3 = audit.agentThree?.computedScore || 0;
            runningScoreSum += (a1 + a2 + a3) / 3;
        });

        res.json({
            totalAudits: userAudits.length,
            averageRiskScore: Math.round(runningScoreSum / userAudits.length)
        });
    } catch (err) {
        res.status(500).json({ error: "Failed to compile analytical data metrics." });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const activeUserId = getUserId(req);
        if (!activeUserId) return res.status(401).json({ error: "Unauthorized user identity constraints." });

        const target = await Audit.findOneAndDelete({ _id: req.params.id, userId: activeUserId });
        if (!target) return res.status(404).json({ error: "Record not found or unauthorized access." });
        res.json({ success: true, message: "Audit deleted cleanly from Atlas collection." });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete target record." });
    }
});

router.post('/file', upload.single('contractFile'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "No document file uploaded." });

        const { documentName } = req.body;
        if (!documentName) return res.status(400).json({ error: "Missing document name description." });

        let extractedText = "";

        if (req.file.mimetype === 'application/pdf') {
            try {
                extractedText = await new Promise((resolve, reject) => {
                    const pdfParser = new PDFParser(null, 1);
                    pdfParser.on("pdfParser_dataError", errData => reject(errData.parserError));
                    pdfParser.on("pdfParser_dataReady", pdfData => {
                        resolve(pdfParser.getRawTextContent());
                    });
                    pdfParser.parseBuffer(req.file.buffer);
                });
            } catch (pdfErr) {
                console.error("PDF Parsing Inner Error:", pdfErr);
                return res.status(400).json({ error: "Failed to extract text strings from PDF structure." });
            }
        } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const docxResult = await mammoth.extractRawText({ buffer: req.file.buffer });
            extractedText = docxResult.value;
        } else {
            return res.status(400).json({ error: "Unsupported format. Only PDF and DOCX files are allowed." });
        }

        if (!extractedText || extractedText.trim().length === 0) {
            return res.status(400).json({ error: "Could not extract readable text strings from this file configuration." });
        }

        const sanitizer = new PiiSanitizer();
        const cleanText = sanitizer.sanitize(extractedText);
        const targetTextForAi = cleanText.substring(0, 1500);

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        const MODEL_NAME = "openai/gpt-oss-20b";

        const commercialPrompt = "You are a commercial contract auditor. Scan for liability, caps, and exposure. Output ONLY JSON. No markdown wraps. Keep summary under 20 words. Grade risk strictly between 0 and 100. Limit riskyPhrases to MAXIMUM 2 ITEMS. Output format: {\"summary\": \"text\", \"computedScore\": 50, \"riskyPhrases\": [\"phrase1\", \"phrase2\"]}";
        const compliancePrompt = "You are a compliance officer. Scan for regulatory and GDPR violations. Output ONLY JSON. No markdown wraps. Keep summary under 20 words. Grade risk strictly between 0 and 100. Limit riskyPhrases to MAXIMUM 2 ITEMS. Output format: {\"summary\": \"text\", \"computedScore\": 50, \"riskyPhrases\": [\"phrase1\", \"phrase2\"]}";
        const adversarialPrompt = "You are an adversarial legal specialist. Scan for loopholes and hidden traps. Output ONLY JSON. No markdown wraps. Keep summary under 20 words. Grade risk strictly between 0 and 100. Limit riskyPhrases to MAXIMUM 2 ITEMS. Output format: {\"summary\": \"text\", \"computedScore\": 50, \"riskyPhrases\": [\"phrase1\", \"phrase2\"]}";

        const [res1, res2, res3] = await Promise.all([
            groq.chat.completions.create({ messages: [{ role: "system", content: commercialPrompt }, { role: "user", content: targetTextForAi }], model: MODEL_NAME, response_format: { type: "json_object" } }),
            groq.chat.completions.create({ messages: [{ role: "system", content: compliancePrompt }, { role: "user", content: targetTextForAi }], model: MODEL_NAME, response_format: { type: "json_object" } }),
            groq.chat.completions.create({ messages: [{ role: "system", content: adversarialPrompt }, { role: "user", content: targetTextForAi }], model: MODEL_NAME, response_format: { type: "json_object" } })
        ]);

        const agentOne = JSON.parse(res1.choices[0].message.content);
        const agentTwo = JSON.parse(res2.choices[0].message.content);
        const agentThree = JSON.parse(res3.choices[0].message.content);

        const activeUserId = getUserId(req);

        const newAudit = new Audit({
            userId: activeUserId,
            documentName,
            rawText: extractedText,
            agentOne,
            agentTwo,
            agentThree
        });

        await newAudit.save();

        if (activeUserId) {
            await User.findByIdAndUpdate(activeUserId, { $inc: { totalFilesUploaded: 1 } });
        }

        res.status(201).json(newAudit);

    } catch (err) {
        console.error("Audit Route Error:", err);
        res.status(500).json({ error: "Internal server processing failure during legal risk audit." });
    }
});

module.exports = router;

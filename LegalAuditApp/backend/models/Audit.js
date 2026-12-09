const mongoose = require('mongoose');

const AuditSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    documentName: {
        type: String,
        required: true
    },
    rawText: {
        type: String,
        default: ""
    },
    agentOne: {
        summary: { type: String, default: "" },
        riskyPhrases: { type: [String], default: [] },
        computedScore: { type: Number, default: 0 }
    },
    agentTwo: {
        summary: { type: String, default: "" },
        riskyPhrases: { type: [String], default: [] },
        computedScore: { type: Number, default: 0 }
    },
    agentThree: {
        summary: { type: String, default: "" },
        riskyPhrases: { type: [String], default: [] },
        computedScore: { type: Number, default: 0 }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.models.Audit || mongoose.model('Audit', AuditSchema);

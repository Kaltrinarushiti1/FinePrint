const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const User = require('../models/User');
const Audit = require('../models/Audit');
const { isAdmin } = require('../middleware/adminMiddleware');

router.get('/users', isAdmin, async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 }).lean();

        const usersWithRealCounts = await Promise.all(users.map(async (user) => {
            const targetObjectId = new mongoose.Types.ObjectId(user._id);
            const actualAuditCount = await Audit.countDocuments({ userId: targetObjectId });

            user.totalFilesUploaded = actualAuditCount;

            return user;
        }));

        res.json(usersWithRealCounts);
    } catch (err) {
        console.error(" Admin Registry Pipeline Failure:", err);
        res.status(500).json({ error: "Failed to fetch workspace users list." });
    }
});

router.delete('/users/:id', isAdmin, async (req, res) => {
    try {
        const userIdToDelete = req.params.id;
        const targetUser = await User.findById(userIdToDelete);
        if (!targetUser) return res.status(404).json({ error: "Target account profile not found." });
        if (targetUser.role === 'admin') {
            return res.status(400).json({ error: "Protected Master Admin accounts cannot be terminated." });
        }

        await User.findByIdAndDelete(userIdToDelete);
        res.json({ success: true, message: "User account deleted cleanly from Atlas collection." });
    } catch (err) {
        res.status(500).json({ error: "Failed to execute administrative account deletion." });
    }
});

module.exports = router;

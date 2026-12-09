const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const User = require('../models/User');

const registerSchema = z.object({
    email: z.string().email({ message: "Please enter a valid email address." }),
    password: z.string()
        .min(8, { message: "Password must be at least 8 characters long." })
        .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter (A-Z)." })
        .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter (a-z)." })
        .regex(/[0-9]/, { message: "Password must contain at least one number (0-9)." })
        .regex(/[^A-Za-z0-9]/, { message: "Password must contain at least one special character (!@#$%^&*)." })
});

router.post('/register', async (req, res) => {
    try {
        const validation = registerSchema.safeParse(req.body);
        if (!validation.success) {
            const firstErrorMessage = validation.error.issues[0].message;
            return res.status(400).json({ error: firstErrorMessage });
        }

        const { email, password } = validation.data;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ error: "An account with this email already exists." });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            email,
            password: hashedPassword,
            role: 'user',
            totalFilesUploaded: 0
        });

        await newUser.save();
        res.status(201).json({ message: "Registration successful." });
    } catch (err) {
        console.error("REAL DB REJECTION LOG:", err);
        res.status(500).json({ error: "Registration processing failure due to system storage constraints." });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "Invalid email or password credentials." });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: "Invalid email or password credentials." });

        const token = jwt.sign({ id: user._id }, 'SECRET_KEY_MATRIX_8899', { expiresIn: '7d' });

        res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ error: "Login server failure." });
    }
});

router.get('/admin/users', async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ error: "Access denied. Administrative privileges required." });
        }

        const users = await User.find({}, '-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Administrative record pipeline retrieval failure.' });
    }
});

router.delete('/admin/users/:id', async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ error: "Access denied. Administrative privileges required." });
        }

        const userToDelete = await User.findById(req.params.id);
        if (!userToDelete) return res.status(404).json({ error: 'Target user record not found.' });
        if (userToDelete.role === 'admin') return res.status(400).json({ error: 'Protected Master Admin accounts cannot be terminated.' });

        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User account successfully terminated.' });
    } catch (err) {
        res.status(500).json({ error: 'Administrative deletion pipeline failure.' });
    }
});

module.exports = router;

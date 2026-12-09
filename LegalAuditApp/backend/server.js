require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const authRoutes = require('./routes/authRoutes');
const auditRoutes = require('./routes/auditRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB!'))
    .catch(err => console.error('DB Error:', err));

const authGatekeeper = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).json({ error: "No validation token provided." });

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, 'SECRET_KEY_MATRIX_8899');

        const User = require('./models/User');
        const dbUser = await User.findById(decoded.id);

        if (!dbUser) return res.status(401).json({ error: "User profile no longer exists." });

        req.user = {
            id: dbUser._id,
            email: dbUser.email,
            role: dbUser.role
        };

        next();
    } catch (err) {
        return res.status(403).json({ error: "Invalid or expired authorization token." });
    }
};

app.use('/api/auth', authRoutes);

app.use('/api/audit', authGatekeeper, auditRoutes);
app.use('/api/audits', authGatekeeper, auditRoutes);
app.use('/api/admin', authGatekeeper, adminRoutes);

app.listen(PORT, () => {
    console.log(`Running on port ${PORT}`);
});

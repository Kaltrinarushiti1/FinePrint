const User = require('../models/User');

const isAdmin = async (req, res, next) => {
    try {
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "Not authorized, no user session found" });
        }

        const currentUser = await User.findById(req.user.id);

        if (!currentUser) {
            return res.status(404).json({ message: "User profile not found in database" });
        }

        if (currentUser.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin resources only" });
        }

        next();

    } catch (error) {
        console.error("Error in adminMiddleware:", error.message);
        res.status(500).json({ message: "Internal server security error" });
    }
};

module.exports = { isAdmin };

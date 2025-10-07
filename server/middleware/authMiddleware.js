
const jwt = require('jsonwebtoken');
const User = require('../models/Users');
const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const role = (requiredRole) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                message: 'Access denied. Authentication required.'
            });
        }
        if (req.user.role !== requiredRole) {
            return res.status(403).json({
                message: `Access denied. Requires '${requiredRole}' role.`
            });
        }
        next();
    };
};
module.exports = { protect, role };

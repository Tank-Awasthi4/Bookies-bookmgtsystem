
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
module.exports = role;
const jwt = require('jsonwebtoken');

// Checks if the user has a valid JWT token 
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // Must return 401 if no token 
    if (!token) return res.status(401).json({ error: "Access denied. No token provided." });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Attaches user info (id, name, role) 
        next();
    } catch (err) {
        // Must return 403 if token is invalid/expired 
        res.status(403).json({ error: "Invalid or expired token." });
    }
};

// Checks if the user's role is allowed (RBAC) 
const authorize = (roles = []) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            // Must return 403 if insufficient permission 
            return res.status(403).json({ error: "Access restricted. Insufficient permissions." });
        }
        next();
    };
};

module.exports = { verifyToken, authorize };
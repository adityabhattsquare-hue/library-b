/**
 * Role-based authorization middleware
 * @param {String|Array} roles - Allowed role(s)
 */
module.exports = (roles) => {
  return (req, res, next) => {
    // If auth middleware didn't attach user
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        message: "Unauthorized access"
      });
    }

    // Allow single role or multiple roles
    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied: insufficient permissions"
      });
    }

    next();
  };
};

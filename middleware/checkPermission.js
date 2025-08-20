const permissions = require('../config/permissions');


function checkPermission(action) {
  return (req, res, next) => {
    const role = req.user.role; // authMiddleware me set hota hai
    req.permissions = permissions[role] || {}; // extra: so controllers can access
    if (permissions[role]?.[action]) {
      return next();
    }
    return res.status(403).json({ message: 'Access Denied' });
  };
}

module.exports = checkPermission;

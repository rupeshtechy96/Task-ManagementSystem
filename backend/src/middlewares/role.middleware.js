const { errorResponse } = require("../utils/apiResponse");

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return errorResponse(res, 403, "Forbidden: access denied");
    }

    next();
  };
};

module.exports = authorizeRoles;
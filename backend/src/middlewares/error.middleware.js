const { errorResponse } = require("../utils/apiResponse");

const notFound = (req, res, next) => {
  return errorResponse(res, 404, `Route not found: ${req.originalUrl}`);
};

const globalErrorHandler = (err, req, res, next) => {
  console.error(err);

  return errorResponse(
    res,
    err.statusCode || 500,
    err.message || "Internal server error"
  );
};

module.exports = {
  notFound,
  globalErrorHandler,
};
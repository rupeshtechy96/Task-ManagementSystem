const {
  registerUserService,
  loginUserService,
} = require("../services/auth.service");
const { successResponse } = require("../utils/apiResponse");

const register = async (req, res, next) => {
  try {
    const result = await registerUserService(req.body);
    return successResponse(res, 201, "User registered successfully", result);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await loginUserService(req.body);
    return successResponse(res, 200, "Login successful", result);
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    return successResponse(res, 200, "Profile fetched successfully", req.user);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getProfile,
};
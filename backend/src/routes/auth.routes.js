const express = require("express");
const router = express.Router();

const { register, login, getProfile } = require("../controllers/auth.controller");
const protect = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  registerValidation,
  loginValidation,
} = require("../validations/auth.validation");

router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);
router.get("/profile", protect, getProfile);

module.exports = router;
const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");

const protect = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  createTaskValidation,
  updateTaskValidation,
} = require("../validations/task.validation");

router.use(protect);

router.post("/", createTaskValidation, validate, createTask);
router.get("/", getTasks);
router.get("/:id", getTaskById);
router.put("/:id", updateTaskValidation, validate, updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
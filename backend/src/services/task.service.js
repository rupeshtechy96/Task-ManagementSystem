const mongoose = require("mongoose");
const Task = require("../models/task.model");

const createTaskService = async ({ title, description, status, userId }) => {
  const task = await Task.create({
    title,
    description,
    status: status || "pending",
    createdBy: userId,
  });

  return task;
};

const getTasksService = async (user) => {
  if (user.role === "admin") {
    return await Task.find().populate("createdBy", "name email role");
  }

  return await Task.find({ createdBy: user._id }).populate(
    "createdBy",
    "name email role"
  );
};

const getSingleTaskService = async (taskId, user) => {
  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    const error = new Error("Invalid task ID");
    error.statusCode = 400;
    throw error;
  }

  const task = await Task.findById(taskId).populate("createdBy", "name email role");

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  if (user.role !== "admin" && task.createdBy._id.toString() !== user._id.toString()) {
    const error = new Error("Forbidden: you can only access your own tasks");
    error.statusCode = 403;
    throw error;
  }

  return task;
};

const updateTaskService = async (taskId, updates, user) => {
  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    const error = new Error("Invalid task ID");
    error.statusCode = 400;
    throw error;
  }

  const task = await Task.findById(taskId);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  if (user.role !== "admin" && task.createdBy.toString() !== user._id.toString()) {
    const error = new Error("Forbidden: you can only update your own tasks");
    error.statusCode = 403;
    throw error;
  }

  if (updates.title !== undefined) task.title = updates.title;
  if (updates.description !== undefined) task.description = updates.description;
  if (updates.status !== undefined) task.status = updates.status;

  await task.save();

  return task;
};

const deleteTaskService = async (taskId, user) => {
  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    const error = new Error("Invalid task ID");
    error.statusCode = 400;
    throw error;
  }

  const task = await Task.findById(taskId);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  if (user.role !== "admin" && task.createdBy.toString() !== user._id.toString()) {
    const error = new Error("Forbidden: you can only delete your own tasks");
    error.statusCode = 403;
    throw error;
  }

  await task.deleteOne();

  return true;
};

module.exports = {
  createTaskService,
  getTasksService,
  getSingleTaskService,
  updateTaskService,
  deleteTaskService,
};
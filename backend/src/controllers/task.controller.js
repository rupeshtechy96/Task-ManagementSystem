const {
  createTaskService,
  getTasksService,
  getSingleTaskService,
  updateTaskService,
  deleteTaskService,
} = require("../services/task.service");
const { successResponse } = require("../utils/apiResponse");

const createTask = async (req, res, next) => {
  try {
    const task = await createTaskService({
      ...req.body,
      userId: req.user._id,
    });

    return successResponse(res, 201, "Task created successfully", task);
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const tasks = await getTasksService(req.user);
    return successResponse(res, 200, "Tasks fetched successfully", tasks);
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await getSingleTaskService(req.params.id, req.user);
    return successResponse(res, 200, "Task fetched successfully", task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await updateTaskService(req.params.id, req.body, req.user);
    return successResponse(res, 200, "Task updated successfully", task);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    await deleteTaskService(req.params.id, req.user);
    return successResponse(res, 200, "Task deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
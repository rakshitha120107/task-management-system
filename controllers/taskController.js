import mongoose from "mongoose";
import Task from "../models/taskModel.js";

const validStatuses = ["Pending", "In Progress", "Completed"];
const validPriorities = ["Low", "Medium", "High"];

const validateTaskId = (id, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ success: false, message: "Invalid task ID" });
    return false;
  }
  return true;
};

export const createTask = async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Task title is required"
    });
  }

  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be Pending, In Progress or Completed"
    });
  }

  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      message: "Priority must be Low, Medium or High"
    });
  }

  if (dueDate && Number.isNaN(Date.parse(dueDate))) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid dueDate"
    });
  }

  const task = await Task.create({
    title: title.trim(),
    description,
    status,
    priority,
    dueDate: dueDate || null
  });

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task
  });
};

export const getTasks = async (req, res) => {
  const { status, priority, search, sort } = req.query;
  const filter = {};

  if (status) {
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status filter" });
    }
    filter.status = status;
  }

  if (priority) {
    if (!validPriorities.includes(priority)) {
      return res.status(400).json({ success: false, message: "Invalid priority filter" });
    }
    filter.priority = priority;
  }

  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  const sortOptions = {
    latest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    dueDate: { dueDate: 1 },
    dueDateDesc: { dueDate: -1 }
  };

  if (sort && !sortOptions[sort]) {
    return res.status(400).json({
      success: false,
      message: "Sort must be latest, oldest, dueDate or dueDateDesc"
    });
  }

  const tasks = await Task.find(filter).sort(sortOptions[sort] || { createdAt: -1 });

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
};

export const getTaskById = async (req, res) => {
  if (!validateTaskId(req.params.id, res)) return;

  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  res.status(200).json({ success: true, data: task });
};

export const updateTask = async (req, res) => {
  if (!validateTaskId(req.params.id, res)) return;

  const allowedFields = ["title", "description", "status", "priority", "dueDate"];
  const updates = {};
  const keys = Object.keys(req.body);

  if (keys.length === 0) {
    return res.status(400).json({ success: false, message: "Provide at least one field to update" });
  }

  for (const key of keys) {
    if (!allowedFields.includes(key)) {
      return res.status(400).json({ success: false, message: `Invalid field: ${key}` });
    }
    updates[key] = req.body[key];
  }

  if ("title" in updates && (typeof updates.title !== "string" || !updates.title.trim())) {
    return res.status(400).json({ success: false, message: "Task title cannot be empty" });
  }

  if ("status" in updates && !validStatuses.includes(updates.status)) {
    return res.status(400).json({ success: false, message: "Invalid status" });
  }

  if ("priority" in updates && !validPriorities.includes(updates.priority)) {
    return res.status(400).json({ success: false, message: "Invalid priority" });
  }

  if ("dueDate" in updates && updates.dueDate !== null &&
      updates.dueDate !== "" && Number.isNaN(Date.parse(updates.dueDate))) {
    return res.status(400).json({ success: false, message: "Please provide a valid dueDate" });
  }

  if (updates.dueDate === "") updates.dueDate = null;
  if (typeof updates.title === "string") updates.title = updates.title.trim();

  const task = await Task.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: task
  });
};

export const deleteTask = async (req, res) => {
  if (!validateTaskId(req.params.id, res)) return;

  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  res.status(200).json({ success: true, message: "Task deleted successfully" });
};

export const getTaskStats = async (req, res) => {
  const counts = await Task.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  const summary = { total: 0, pending: 0, inProgress: 0, completed: 0 };

  for (const item of counts) {
    summary.total += item.count;
    if (item._id === "Pending") summary.pending = item.count;
    if (item._id === "In Progress") summary.inProgress = item.count;
    if (item._id === "Completed") summary.completed = item.count;
  }

  res.status(200).json({
    success: true,
    message: "Task statistics retrieved successfully",
    data: summary
  });
};

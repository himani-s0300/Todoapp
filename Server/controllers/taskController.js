
const mongoose = require("mongoose");
const Task = require("../models/Task");

const validPriorities = ["Low", "Medium", "High"];

// 1. CREATE A NEW TASK
const createTask = async (req, res, next) => {
  try {
    const {
      title,
      description,
      isCompleted,
      dueDate,
      priority
    } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required."
      });
    }

    if (
      description !== undefined &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        message: "Description must be a string."
      });
    }

    if (
      isCompleted !== undefined &&
      typeof isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        message: "isCompleted must be true or false."
      });
    }

    if (
      dueDate !== undefined &&
      dueDate !== null &&
      (
        typeof dueDate !== "string" ||
        !dueDate.trim() ||
        Number.isNaN(Date.parse(dueDate))
      )
    ) {
      return res.status(400).json({
        message: "Please provide a valid dueDate."
      });
    }

    if (
      priority !== undefined &&
      !validPriorities.includes(priority)
    ) {
      return res.status(400).json({
        message: "Priority must be Low, Medium, or High."
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      isCompleted,
      dueDate,
      priority: priority || "Medium",
      user: req.user._id
    });

    res.status(201).json({
      message: "Task created successfully.",
      task
    });
  } catch (error) {
    next(error);
  }
};

// 2. GET ALL TASKS
const getTasks = async (req, res, next) => {
  try {
    const filter = {
      user: req.user._id
    };

    if (req.query.completed !== undefined) {
      if (!["true", "false"].includes(req.query.completed)) {
        return res.status(400).json({
          message: "Completed must be true or false."
        });
      }

      filter.isCompleted = req.query.completed === "true";
    }

    const tasks = await Task.find(filter).sort({
      createdAt: -1
    });

    res.status(200).json({
      count: tasks.length,
      tasks
    });
  } catch (error) {
    next(error);
  }
};

// 3. GET A SINGLE TASK
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID."
      });
    }

    const task = await Task.findOne({
      _id: id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// 4. UPDATE A TASK
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID."
      });
    }

    const allowedFields = [
      "title",
      "description",
      "isCompleted",
      "dueDate",
      "priority"
    ];

    const updates = Object.keys(req.body);

    if (updates.length === 0) {
      return res.status(400).json({
        message: "Please provide at least one field to update."
      });
    }

    const invalidFields = updates.filter(
      (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        message: "Invalid fields provided.",
        invalidFields
      });
    }

    if (
      "title" in req.body &&
      (
        typeof req.body.title !== "string" ||
        !req.body.title.trim()
      )
    ) {
      return res.status(400).json({
        message: "Task title cannot be empty."
      });
    }

    if (
      "description" in req.body &&
      typeof req.body.description !== "string"
    ) {
      return res.status(400).json({
        message: "Description must be a string."
      });
    }

    if (
      "isCompleted" in req.body &&
      typeof req.body.isCompleted !== "boolean"
    ) {
      return res.status(400).json({
        message: "isCompleted must be true or false."
      });
    }

    if (
      "dueDate" in req.body &&
      req.body.dueDate !== null &&
      (
        typeof req.body.dueDate !== "string" ||
        !req.body.dueDate.trim() ||
        Number.isNaN(Date.parse(req.body.dueDate))
      )
    ) {
      return res.status(400).json({
        message: "Please provide a valid dueDate."
      });
    }

    if (
      "priority" in req.body &&
      !validPriorities.includes(req.body.priority)
    ) {
      return res.status(400).json({
        message: "Priority must be Low, Medium, or High."
      });
    }

    if ("title" in req.body) {
      req.body.title = req.body.title.trim();
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.status(200).json({
      message: "Task updated successfully.",
      task
    });
  } catch (error) {
    next(error);
  }
};

// 5. DELETE A TASK
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID."
      });
    }

    const task = await Task.findOneAndDelete({
      _id: id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.status(200).json({
      message: "Task deleted successfully.",
      task
    });
  } catch (error) {
    next(error);
  }
};

// EXPORT FUNCTIONS
module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};

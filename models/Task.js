const mongoose = require("mongoose");

// Define Task Schema
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "Task title cannot be empty"
      }
    },

    description: {
      type: String,
      trim: true
    },

    isCompleted: {
      type: Boolean,
      default: false
    },

    dueDate: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

// Create Task Model
const Task = mongoose.model("Task", taskSchema);

// Export Task Model
module.exports = Task;

const express = require("express");
const router = express.Router();

// Import task controller functions
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

// Import authentication middleware
const { protect } = require("../middleware/authMiddleware");

// Protect all task routes
router.use(protect);

// Task routes
router.route("/")
  .post(createTask)
  .get(getTasks);

router.route("/:id")
  .get(getTaskById)
  .put(updateTask)
  .patch(updateTask)
  .delete(deleteTask);

module.exports = router;

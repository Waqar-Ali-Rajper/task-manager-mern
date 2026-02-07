const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getStats,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// Get stats (must be before /:id route)
router.get('/stats', protect, getStats);

// Task CRUD routes
router.route('/')
  .get(protect, getTasks)      // Get all tasks
  .post(protect, createTask);  // Create task

router.route('/:id')
  .get(protect, getTask)       // Get single task
  .put(protect, updateTask)    // Update task
  .delete(protect, deleteTask); // Delete task

module.exports = router;
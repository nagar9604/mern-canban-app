const express = require('express');
const router = express.Router();
const {
  createTask,
  getBoardTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', createTask);
router.get('/workspace/:workspaceId', getBoardTasks);
router.get('/board/:boardId', getBoardTasks);
router.put('/:taskId', updateTask);
router.delete('/:taskId', deleteTask);

module.exports = router;
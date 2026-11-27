const express = require('express');
const router = express.Router();
const {
  createBoard,
  getWorkspaceBoards,
  getBoardById
} = require('../controllers/boardController');

const { protect } = require('../middleware/authMiddleware');
const { checkWorkspaceRole } = require('../middleware/roleMiddleware');

router.use(protect);

// Naya board sirf workspace ke ADMIN/MEMBER bana sakte hain
router.post('/', checkWorkspaceRole('ADMIN', 'MEMBER'), createBoard);

// Workspace ke saare boards fetch karna
router.get('/workspace/:workspaceId', checkWorkspaceRole('ADMIN', 'MEMBER'), getWorkspaceBoards);

// Single board fetch karna
router.get('/:boardId', getBoardById);

module.exports = router;
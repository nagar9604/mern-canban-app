const express = require('express');
const router = express.Router();

const {
  createWorkspace,
  getMyWorkspaces,
  getWorkspaceById, // <-- Yeh import zaroori hai Team & Settings ke liye
  addMember,
  removeMember
} = require('../controllers/workspaceController');

const { protect } = require('../middleware/authMiddleware');
const { checkWorkspaceRole } = require('../middleware/roleMiddleware');

// Saare routes protected hain (Logged-in user required)
router.use(protect);

router.post('/', createWorkspace);
router.get('/', getMyWorkspaces);
router.get('/:workspaceId', getWorkspaceById); // <-- Single workspace fetch route

// Sirf ADMIN roles waale hi member add ya remove kar sakte hain
// (Note: 'Admin' ya 'ADMIN' dono ke liye middleware ko safe rakhein)
router.post('/:workspaceId/members', checkWorkspaceRole('Admin'), addMember);
router.delete('/:workspaceId/members/:userId', checkWorkspaceRole('Admin'), removeMember);

module.exports = router;
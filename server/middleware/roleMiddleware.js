const Workspace = require('../models/Workspace');

// 1. Global System Role Check
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: 'Access denied: Permission nahi hai' 
      });
    }
    next();
  };
};

// 2. Specific Workspace Role Check
const checkWorkspaceRole = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      const workspaceId = req.params.workspaceId || req.body.workspaceId;
      const workspace = await Workspace.findById(workspaceId);

      if (!workspace) {
        return res.status(404).json({ message: 'Workspace nahi mila' });
      }

      // req.user.id ko String format mein match kar rahe hain
      const member = workspace.members.find(
        (m) => m.user.toString() === req.user.id.toString()
      );

      if (!member) {
        return res.status(403).json({ message: 'Aap is workspace ke member nahi hain' });
      }

      if (!allowedRoles.includes(member.role)) {
        return res.status(403).json({ message: 'Aapko is action ki permission nahi hai' });
      }

      next();
    } catch (error) {
      res.status(500).json({ message: 'Role check mein error aaya', error: error.message });
    }
  };
};

module.exports = { authorize, checkWorkspaceRole };
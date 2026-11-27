const Workspace = require('../models/Workspace');
const User = require('../models/User');

// 1. CREATE WORKSPACE
exports.createWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Workspace name is required' });
    }

    // Creator ko ADMIN member ki tarah add karte hain
    const workspace = await Workspace.create({
      name,
      description,
      owner: req.user.id,
      members: [{ user: req.user.id, role: 'Admin' }]
    });

    res.status(201).json(workspace);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 2. GET USER WORKSPACES
exports.getMyWorkspaces = async (req, res) => {
  try {
    // Un saare workspaces ko dhoondo jahan logged-in user member hai
    const workspaces = await Workspace.find({
      'members.user': req.user.id
    }).populate('owner', 'name email');

    res.status(200).json(workspaces);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 3. ADD MEMBER TO WORKSPACE
exports.addMember = async (req, res) => {
  try {
    const { email, role } = req.body;
    const { workspaceId } = req.params;

    // Email se user dhoondo
    const userToAdd = await User.findOne({ email });
    if (!userToAdd) {
      return res.status(404).json({ message: 'User not found' });
    }

    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) {
      return res.status(404).json({ message: 'Workspace not found' });
    }

    // Check agar user pehle se member hai
    const isMember = workspace.members.some(
      (m) => m.user.toString() === userToAdd._id.toString()
    );

    if (isMember) {
      return res.status(400).json({ message: 'User is already a member' });
    }

    // Member add karo
    workspace.members.push({ user: userToAdd._id, role: role || 'MEMBER' });
    await workspace.save();

    res.status(200).json({ message: 'Member successfully added', workspace });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 4. REMOVE MEMBER
exports.removeMember = async (req, res) => {
  try {
    const { workspaceId, userId } = req.params;

    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) {
      return res.status(404).json({ message: 'Workspace not found' });
    }

    // Owner ko remove nahi kar sakte
    if (workspace.owner.toString() === userId) {
      return res.status(400).json({ message: 'cannot remove the workspace owner' });
    }

    workspace.members = workspace.members.filter(
      (m) => m.user.toString() !== userId
    );

    await workspace.save();

    res.status(200).json({ message: 'Member removed successfully', workspace });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 5. GET SINGLE WORKSPACE (Team & Settings ke liye)
exports.getWorkspaceById = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.workspaceId)
      .populate('members.user', 'name email')
      .populate('owner', 'name email');

    if (!workspace) {
      return res.status(404).json({ message: 'Workspace not found' });
    }

    res.status(200).json(workspace);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
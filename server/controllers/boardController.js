const Board = require('../models/Board');

// 1. CREATE BOARD IN A WORKSPACE
exports.createBoard = async (req, res) => {
  try {
    const { name, workspaceId } = req.body;

    if (!name || !workspaceId) {
      return res.status(400).json({ message: 'Board name aur Workspace ID zaroori hai' });
    }

    // Default Kanban columns setup
    const defaultColumns = [
      { name: 'To Do', order: 1 },
      { name: 'In Progress', order: 2 },
      { name: 'Completed', order: 3 }
    ];

    const board = await Board.create({
      name,
      workspace: workspaceId,
      columns: defaultColumns,
      createdBy: req.user.id
    });

    res.status(201).json(board);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 2. GET ALL BOARDS OF A WORKSPACE
exports.getWorkspaceBoards = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const boards = await Board.find({ workspace: workspaceId })
      .populate('createdBy', 'name email');

    res.status(200).json(boards);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 3. GET SINGLE BOARD DETAILS
exports.getBoardById = async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId);
    
    if (!board) {
      return res.status(404).json({ message: 'Board nahi mila' });
    }

    res.status(200).json(board);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
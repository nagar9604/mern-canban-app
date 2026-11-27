const Task = require('../models/Task');

// 1. CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description, boardId, workspaceId, column, status, assignedTo, priority, dueDate } = req.body;

    // workspaceId zaroori hai (boardId optional fallback support ke sath)
    if (!title || (!workspaceId && !boardId)) {
      return res.status(400).json({ message: 'Title aur Workspace ID zaroori hain' });
    }

    const userId = req.user?._id || req.user?.id;
    const targetWorkspace = workspaceId || boardId;

    const task = await Task.create({
      title,
      description,
      workspace: targetWorkspace,
      board: boardId || targetWorkspace, // Fallback if boardId isn't separately provided
      status: status || column || 'TODO', // Standard status sync
      column: column || status || 'To Do',
      assignedTo,
      priority: priority || 'Medium',
      dueDate,
      createdBy: userId
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('Create Task Error:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 2. GET ALL TASKS OF A WORKSPACE / BOARD
exports.getBoardTasks = async (req, res) => {
  try {
    const { workspaceId, boardId } = req.params;
    const targetId = workspaceId || boardId;

    // Both workspace aur board fields par search karo
    const tasks = await Task.find({
      $or: [{ workspace: targetId }, { board: targetId }]
    })
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.status(200).json(tasks);
  } catch (error) {
    console.error('Get Tasks Error:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 3. UPDATE TASK / MOVE TASK
exports.updateTask = async (req, res) => {
  try {
    const { taskId, id } = req.params;
    const targetTaskId = taskId || id;

    const updatedTask = await Task.findByIdAndUpdate(
      targetTaskId,
      req.body,
      { new: true }
    ).populate('assignedTo', 'name email');

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task nahi mila' });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error('Update Task Error:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 4. DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const { taskId, id } = req.params;
    const targetTaskId = taskId || id;

    const task = await Task.findByIdAndDelete(targetTaskId);
    if (!task) {
      return res.status(404).json({ message: 'Task nahi mila' });
    }

    res.status(200).json({ message: 'Task delete ho gaya' });
  } catch (error) {
    console.error('Delete Task Error:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
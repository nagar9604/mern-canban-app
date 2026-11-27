const mongoose = require('mongoose');

const BoardSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a board title'],
      trim: true,
    },
    workspace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workspace',
      required: true,
    },
    // Visual columns for Kanban layout
    columns: {
      type: [String],
      default: ['To-Do', 'In Progress', 'Completed'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Board', BoardSchema);
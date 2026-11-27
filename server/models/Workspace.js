const mongoose = require('mongoose')

const WorkspaceSchema = new mongoose.Schema({
    name: {
      type: String,
      required: [true, 'Please add a workspace name'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    members: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        role: {
          type: String,
          enum: ['Admin', 'Member', 'Guest', 'ADMIN', 'MEMBER', 'GUEST'],
          default: 'Admin',
        },
      },
    ],
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Workspace', WorkspaceSchema)
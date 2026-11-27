const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6
    },
    avatar: {
      type: String,
      default: ''
    },
    role: {
      type: String,
      enum: ['ADMIN', 'USER'],
      default: 'USER'
    }
  },
  {
    timestamps: true // ✅ Fields ke bracket `{}` ke baahar second object me hona chahiye (lowercase 's' ke sath)
  }
);

module.exports = mongoose.model('User', UserSchema);
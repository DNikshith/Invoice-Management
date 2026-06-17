
const mongoose = require('mongoose');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [emailRegex, 'Please enter a valid email address'],
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.models.User || mongoose.model('User', userSchema);

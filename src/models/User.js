const mongoose = require('mongoose');

const permissionSchema = new mongoose.Schema(
  {
    module: { type: String, required: true, trim: true },
    actions: [{ type: String, enum: ['create', 'read', 'update', 'delete'] }],
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'supervisor', 'operator', 'customer'], default: 'operator' },
    permissions: [permissionSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);

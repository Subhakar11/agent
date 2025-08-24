const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // hashed
  role: { type: String, default: 'admin' } // we only use admin here
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);

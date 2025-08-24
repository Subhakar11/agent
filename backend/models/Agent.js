const mongoose = require('mongoose');

const AgentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true }, // store with country code as string
  password: { type: String, required: true } // hashed
}, { timestamps: true });

module.exports = mongoose.model('Agent', AgentSchema);

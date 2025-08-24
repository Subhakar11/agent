const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    firstName: { type: String },
    phone: { type: String },
    notes: { type: String },
    assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: "Agent" },
    originalIndex: { type: Number, required: true }, // ✅ must be number
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);

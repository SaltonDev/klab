const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    total: { type: Number, required: true },
    status: { type: String, enum: ["pending", "completed"], required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);

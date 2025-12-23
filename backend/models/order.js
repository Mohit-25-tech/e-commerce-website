const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userId: String,
    products: Array,
    total: Number,
    requestId: { type: String, unique: true },
    status: { type: String, default: "CREATED" }
});

module.exports = mongoose.model("Order", orderSchema);

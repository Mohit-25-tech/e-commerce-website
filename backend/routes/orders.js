const express = require("express");
const Order = require("../models/order");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", auth, async (req, res) => {
    const existing = await Order.findOne({ requestId: req.body.requestId });
    if (existing) return res.json(existing);

    const order = await Order.create({
        ...req.body,
        userId: req.user.id
    });

    res.json(order);
});

module.exports = router;

const express = require("express");
const Product = require("../models/product");

const router = express.Router();

router.get("/", async (req, res) => {
    const products = await Product.find(req.query);
    res.json(products);
});

module.exports = router;

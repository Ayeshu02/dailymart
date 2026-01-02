const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// create user (checkout/order ke time)
router.post("/add", async (req, res) => {
  try{
    const newOrder = new Order(req.body);
    await newOrder.save();

    res.status(201).json({ message: "User saved successfully"});
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message:"Server error"
    });
  }
});

module.exports = router;
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        customer: {
            name: String,
            phone: String, 
            address: String,
            payment: String

        },
        items: Array,
        totalAmount: Number
    },
    { timestamps: true}
);
module.exports =  mongoose.model("Order",orderSchema);
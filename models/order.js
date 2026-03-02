const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({

    orderNumber: {
        type: String
    },

    tableNumber: {
        type: Number,
        required: true
    },

    items: [
        {
            name: String,
            price: Number,
            quantity: Number
        }
    ],

    subtotal: Number,
    gst: Number,
    serviceCharge: Number,
    grandTotal: Number,

    estimatedTime: Number,

    status: {
        type: String,
        enum: ["Placed", "Preparing", "Ready", "Served"],
        default: "Placed"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Order", OrderSchema);
const mongoose = require("mongoose");

const MenuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  price: {
    type: Number,
    required: true
  },

  category: {
    type: String,
    enum: ["Starters", "Main Course", "Desserts", "Beverages"],
    required: true
  },

  image: {
    type: String
  },

  // ✅ ADD THIS
  available: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model("Menu", MenuSchema);
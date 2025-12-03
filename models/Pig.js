const mongoose = require("mongoose");

const pigSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  color: String,
  image: String,
});

module.exports = mongoose.model("Pig", pigSchema);

const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
 // use timestamps instead of adddedAt key 
},{timestamps:true});

// store mongoose model in a variable to make code readable, clean
const Book = mongoose.model("Book", bookSchema);
module.exports = Book;

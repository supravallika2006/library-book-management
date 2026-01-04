const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/libraryDB");
    console.log("MongoDB connected Successfully");
  } catch (error) {
    console.error("MongoDB connection Failed:", error.message);
    process.exit(1);
  }
};
module.exports = connectDB;

const express = require("express");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const app = express();
connectDB();
app.use(express.json());
app.use("/api/books", bookRoutes);
const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server running on port ${PORT}");
});

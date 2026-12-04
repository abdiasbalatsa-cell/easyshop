require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db')

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "EasyShop API is running"
  });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  });

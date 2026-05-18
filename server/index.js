import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

import authRoutes from "./routes/auth.js";
import templateRoutes from "./routes/templates.js";
import candidateRoutes from "./routes/candidates.js";
import offerRoutes from "./routes/offers.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/offers", offerRoutes);

// Test Route
app.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT DATABASE() AS db");
    res.json({
      message: "Server is running",
      database: rows[0].db,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
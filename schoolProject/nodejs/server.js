import express from "express";
import cors from "cors";
// import dotenv from "dotenv";
import connectDB from "./config/db.js";
import goodRoutes from "./routes/goodRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/goods", goodRoutes);

// Database + Server
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

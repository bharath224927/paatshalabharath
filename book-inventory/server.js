import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import bookRoutes from "./routes/bookRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/books", bookRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("📚 Book Inventory API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

// Routes
import authRoutes from "./routes/auth.js";
import uploadRoutes from "./routes/upload.js";
import adminRoutes from "./routes/admin.js";
import booksRoutes from "./routes/books.js";
import contactRoutes from "./routes/contact.js";
import cartRoutes from "./routes/cart.js";
import orderRoutes from "./routes/orders.js";

import adminOrderRoutes from "./routes/adminOrderRoutes.js";
import adminRevenueRoutes from "./routes/adminRevenueRoutes.js";
import adminBookRoutes from "./routes/adminBook.js";
import adminUserRoutes from "./routes/adminUserRoutes.js"

dotenv.config();
const app = express();

// ===== Middleware =====
app.use(express.json()); // parse JSON bodies
app.use(cookieParser());

// ===== CORS setup =====
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,               // allow cookies and Authorization headers
  })
);

// ===== Serve uploaded images =====
app.use("/uploads", express.static(path.join(process.cwd(), "uploads"))); 
// Access uploaded files via http://localhost:5001/uploads/filename.jpg

// ===== Test Root Route =====
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

// ===== API Routes =====
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/books", booksRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// ===== Admin Routes =====
app.use("/api/admin", adminRoutes); // general admin routes
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/admin/revenue", adminRevenueRoutes);
app.use("/api/admin/books", adminBookRoutes); // add/get books
app.use("/api/admin/Users", adminUserRoutes);

// ===== 404 Handler =====
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ===== Global Error Handler =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Server error" });
});

// ===== MongoDB Connection & Server Start =====
const startServer = async () => {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is not defined in .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};

startServer();

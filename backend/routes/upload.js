import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder for uploads
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Upload user avatar
router.post("/avatar", protect, upload.single("avatar"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  res.status(201).json({
    message: "File uploaded successfully",
    avatarPath: `/uploads/${req.file.filename}`, // path to save in DB
  });
});

export default router;

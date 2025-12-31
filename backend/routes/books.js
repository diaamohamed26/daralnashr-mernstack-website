import express from "express";
import multer from "multer";
import { createBook, getBooks, getBookById, updateBook, deleteBook } from "../controllers/bookController.js";
import { protect } from "../middleware/authMiddleware.js";
import {  adminOnly } from "../middleware/adminMiddleware.js";


const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post("/", protect, adminOnly, upload.single("cover"), createBook);
router.get("/", getBooks);
router.get("/:id", getBookById);
router.put("/:id", protect, adminOnly, updateBook);
router.delete("/:id", protect, adminOnly, deleteBook);

export default router;

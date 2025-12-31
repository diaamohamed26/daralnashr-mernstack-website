import express from "express";
import { getBooks, deleteBook } from "../controllers/bookControllerAdmin.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all books (Admin)
router.get("/", protect, adminOnly, getBooks);

// DELETE book (Admin)
router.delete("/:id", protect, adminOnly, deleteBook);

export default router;

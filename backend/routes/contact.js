import express from "express";
import { sendContactMessage, getAllMessages } from "../controllers/contactController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public route to send contact message
router.post("/", sendContactMessage);

// Admin route to get all messages
router.get("/", protect, adminOnly, getAllMessages);

export default router;

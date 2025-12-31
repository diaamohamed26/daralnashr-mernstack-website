import express from "express";
import {
  getAdminDashboard,
  getAdminMessages,
  markMessageRead,
  deleteMessage,
  getRevenueMonthly,
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js"; // JWT auth middleware
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// ===== Dashboard Stats =====
// First verifyToken sets req.user, then check adminOnly
router.get("/dashboard", protect, adminOnly, getAdminDashboard);

// ===== Revenue Per Month =====
router.get("/revenue/monthly", protect, adminOnly, getRevenueMonthly);

// ===== Messages =====
router.get("/messages", protect, adminOnly, getAdminMessages);
router.put("/messages/:id/read", protect, adminOnly, markMessageRead);
router.delete("/messages/:id", protect , adminOnly, deleteMessage);

export default router;

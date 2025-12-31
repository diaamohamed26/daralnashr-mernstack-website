import express from "express";
import { getRevenue } from "../controllers/revenueController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

/**
 * @route   GET /api/admin/revenue
 * @desc    Get total revenue & monthly revenue (Admin only)
 * @access  Admin
 */
router.get("/", protect, adminOnly, getRevenue);

export default router;

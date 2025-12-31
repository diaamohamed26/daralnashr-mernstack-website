import express from "express";
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/orderController.js";

const router = express.Router();

// POST: إنشاء طلب جديد
router.post("/", createOrder);

// GET: كل الطلبات (Admin)
router.get("/", getAllOrders);

// GET: طلب واحد
router.get("/:id", getOrderById);

// PUT: تحديث حالة الطلب (Admin)
router.put("/:id/status", updateOrderStatus);

export default router;

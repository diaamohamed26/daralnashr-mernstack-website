// routes/adminUserRoutes.js
import express from "express";
import {
  getUsers,
  deleteUser,
  updateUserRole,
  toggleUserStatus,
} from "../controllers/adminUserController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, getUsers);
router.put("/:id/role", protect, adminOnly, updateUserRole);
router.put("/:id/status", protect, adminOnly, toggleUserStatus);
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;

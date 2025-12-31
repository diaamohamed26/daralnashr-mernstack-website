import Order from "../models/Order.js";

// ===== إنشاء طلب جديد =====
export const createOrder = async (req, res) => {
  try {
    const { userId, name, email, phone, address, items, total } = req.body;

    if (!name || !email || !phone || !address || !items || !total) {
      return res.status(400).json({ message: "جميع الحقول مطلوبة" });
    }

    const order = new Order({
      userId,
      name,
      email,
      phone,
      address,
      items,
      total,
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== جلب جميع الطلبات (Admin) =====
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== جلب طلب واحد =====
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "الطلب غير موجود" });
    res.status(200).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===== تحديث حالة الطلب (Admin) =====
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "الطلب غير موجود" });

    order.status = status;
    const updatedOrder = await order.save();
    res.status(200).json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

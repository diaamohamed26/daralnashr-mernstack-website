import Order from "../models/Order.js";

/**
 * @desc    Get all orders (Admin)
 * @route   GET /api/admin/orders
 * @access  Admin
 */
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "فشل تحميل الطلبات" });
  }
};

/**
 * @desc    Get single order by ID (Admin)
 * @route   GET /api/admin/orders/:id
 * @access  Admin
 */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "الطلب غير موجود" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: "خطأ في تحميل الطلب" });
  }
};

/**
 * @desc    Update order status (Admin)
 * @route   PUT /api/admin/orders/:id/status
 * @access  Admin
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "الطلب غير موجود" });
    }

    order.status = status;

    if (status === "تم التسليم") {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
      order.isPaid = true;
      order.paidAt = Date.now();
    }

    if (status === "ملغي") {
      order.isDelivered = false;
    }

    await order.save();

    res.status(200).json({
      message: "تم تحديث حالة الطلب بنجاح",
      order,
    });
  } catch (error) {
    res.status(500).json({ message: "فشل تحديث حالة الطلب" });
  }
};

/**
 * @desc    Delete order (Admin)
 * @route   DELETE /api/admin/orders/:id
 * @access  Admin
 */
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "الطلب غير موجود" });
    }

    await order.deleteOne();
    res.status(200).json({ message: "تم حذف الطلب" });
  } catch (error) {
    res.status(500).json({ message: "فشل حذف الطلب" });
  }
};

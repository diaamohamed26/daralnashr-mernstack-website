import User from "../models/User.js";
import Book from "../models/Book.js";
import Order from "../models/Order.js";
import Contact from "../models/Contact.js";

// ===== Admin Dashboard Stats =====
export const getAdminDashboard = async (req, res) => {
  try {
    const usersCount = await User.countDocuments();
    const booksCount = await Book.countDocuments();
    const ordersCount = await Order.countDocuments();

    // Aggregate revenue only for paid orders
    const totalRevenueAgg = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: null, total: { $sum: "$total" } } }, // <-- updated field
    ]);

    const messagesCount = await Contact.countDocuments();

    res.status(200).json({
      admin: req.user.name,
      users: usersCount,
      books: booksCount,
      orders: ordersCount,
      revenue: totalRevenueAgg[0]?.total || 0,
      messages: messagesCount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Admin dashboard error" });
  }
};

// ===== Get Latest Messages (Admin) =====
export const getAdminMessages = async (req, res) => {
  try {
    const messages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5);
    res.status(200).json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch messages" });
  }
};

// ===== Mark Message as Read =====
export const markMessageRead = async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);
    if (!message) return res.status(404).json({ message: "Message not found" });

    message.isRead = true;
    await message.save();

    res.status(200).json({ message: "Message marked as read" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to mark message as read" });
  }
};

// ===== Delete Message =====
export const deleteMessage = async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ message: "Message not found" });

    res.status(200).json({ message: "Message deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete message" });
  }
};

// ===== Revenue Per Month =====
export const getRevenueMonthly = async (req, res) => {
  try {
    // Aggregate paid orders by month
    const revenueByMonthAgg = await Order.aggregate([
      { $match: { isPaid: true } },
      {
        $group: {
          _id: { $month: "$createdAt" },
          total: { $sum: "$total" }, // <-- updated field
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    // Format as { "1": 1000, "2": 500, ... }
    const revenueByMonth = {};
    revenueByMonthAgg.forEach((r) => {
      revenueByMonth[r._id] = r.total;
    });

    const totalRevenue = revenueByMonthAgg.reduce((sum, r) => sum + r.total, 0);

    res.status(200).json({ totalRevenue, revenueByMonth });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch monthly revenue" });
  }
};

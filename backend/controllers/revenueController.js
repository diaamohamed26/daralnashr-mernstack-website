import Order from "../models/Order.js";

/**
 * @desc Get total revenue & monthly revenue
 * @route GET /api/admin/revenue
 * @access Admin
 */
export const getRevenue = async (req, res) => {
  try {
    // Aggregate only paid orders
    const revenueAgg = await Order.aggregate([
      { $match: { isPaid: true } },
      {
        $group: {
          _id: { $month: "$createdAt" }, // month number 1-12
          monthlyTotal: { $sum: "$total" },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    // Prepare revenueByMonth with all months
    const revenueByMonth = {};
    for (let i = 1; i <= 12; i++) {
      revenueByMonth[i] = 0;
    }
    revenueAgg.forEach((r) => {
      revenueByMonth[r._id] = r.monthlyTotal;
    });

    // Calculate total revenue
    const totalRevenue = Object.values(revenueByMonth).reduce(
      (acc, val) => acc + val,
      0
    );

    res.status(200).json({ totalRevenue, revenueByMonth });
  } catch (error) {
    console.error("Failed to fetch revenue:", error);
    res.status(500).json({ message: "Failed to fetch revenue" });
  }
};

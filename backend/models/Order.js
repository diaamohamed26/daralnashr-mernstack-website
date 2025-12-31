import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    // Optional user (guest checkout)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        title: String,
        price: Number,
        quantity: Number,
      },
    ],

    total: {
      type: Number,
      required: true, // this is used in revenue calculation
    },

    status: {
      type: String,
      enum: ["قيد المعالجة", "تم التأكيد", "قيد الشحن", "تم التسليم", "ملغي"],
      default: "قيد المعالجة",
    },

    isPaid: {
      type: Boolean,
      default: false, // this is required for revenue aggregation
    },

    paidAt: {
      type: Date,
    },

    isDelivered: {
      type: Boolean,
      default: false,
    },

    deliveredAt: {
      type: Date,
    },
  },
  { timestamps: true } // createdAt and updatedAt automatically
);

export default mongoose.model("Order", orderSchema);

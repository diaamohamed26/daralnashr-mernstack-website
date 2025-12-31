import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  category: String,
  cover: String, // image URL
  file: String,  // PDF/EPUB URL
  price: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["draft", "pending", "published"],
    default: "pending",
  },
}, { timestamps: true });

export default mongoose.model("Book", bookSchema);

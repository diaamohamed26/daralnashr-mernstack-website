import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import Book from "../models/Book.js";

dotenv.config();

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Path to JSON file in data folder
const booksFilePath = path.join(process.cwd(), "data", "books.json");

// Read JSON data
const books = JSON.parse(fs.readFileSync(booksFilePath, "utf-8"));

// Seed function
const importData = async () => {
  try {
    await Book.deleteMany(); // optional: clear existing data
    await Book.insertMany(books);
    console.log("Books data imported successfully!");
    process.exit();
  } catch (error) {
    console.error("Error importing books:", error);
    process.exit(1);
  }
};

importData();

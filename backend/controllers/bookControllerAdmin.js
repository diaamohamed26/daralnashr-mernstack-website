import Book from "../models/Book.js";

// GET all books (admin)
export const getBooks = async (req, res) => {
  try {
    // populate author name if exists
    const books = await Book.find()
      .populate("author", "name email") // populate author name & email
      .sort({ createdAt: -1 });

    res.status(200).json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch books" });
  }
};

// DELETE a book (admin)
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    await book.deleteOne();
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
};

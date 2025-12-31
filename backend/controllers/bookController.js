import Book from "../models/Book.js";

// Get all books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "حدث خطأ أثناء جلب الكتب", error: err.message });
  }
};

// Get single book by ID
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "الكتاب غير موجود" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: "حدث خطأ أثناء جلب الكتاب", error: err.message });
  }
};

// Create book
export const createBook = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    const cover = req.file ? `/uploads/${req.file.filename}` : null;

    if (!title || !description || !price || !cover) {
      return res.status(400).json({ message: "جميع الحقول مطلوبة" });
    }

    const book = await Book.create({
      title,
      description,
      cover,
      price,
      author: req.user._id,
      status: "pending",
    });

    res.status(201).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Update book
export const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "الكتاب غير موجود" });

    const { title, description, price, category } = req.body;

    if (title) book.title = title;
    if (description) book.description = description;
    if (price) book.price = price;
    if (category) book.category = category;

    // Update cover if new file uploaded
    if (req.file) {
      book.cover = `/uploads/${req.file.filename}`;
    }

    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: "حدث خطأ أثناء تعديل الكتاب", error: err.message });
  }
};

// Delete book
export const deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: "الكتاب غير موجود" });
    res.json({ message: "تم حذف الكتاب بنجاح" });
  } catch (err) {
    res.status(500).json({ message: "حدث خطأ أثناء حذف الكتاب", error: err.message });
  }
};

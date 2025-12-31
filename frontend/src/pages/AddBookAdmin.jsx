import { useEffect, useState } from "react";
import axios from "axios";

export default function AddBookAdmin() {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
  });
  const [cover, setCover] = useState(null);
  const [previewCover, setPreviewCover] = useState(null); // NEW: preview new cover
  const [editingBookId, setEditingBookId] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  // Fetch books
  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/admin/books`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBooks(res.data);
    } catch (err) {
      console.error("Fetch Books Error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCover(file);

    // Show preview
    if (file) {
      setPreviewCover(URL.createObjectURL(file));
    } else {
      setPreviewCover(null);
    }
  };

  // Create or Update Book
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      if (cover) data.append("cover", cover);

      if (editingBookId) {
        await axios.put(`${API_URL}/api/admin/books/${editingBookId}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Book updated successfully!");
      } else {
        await axios.post(`${API_URL}/api/admin/books`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Book created successfully!");
      }

      // Reset form
      setFormData({ title: "", description: "", price: "", category: "" });
      setCover(null);
      setPreviewCover(null);
      setEditingBookId(null);
      fetchBooks();
    } catch (err) {
      console.error("Submit Book Error:", err.response?.data || err.message);
      alert("Error submitting book");
    } finally {
      setLoading(false);
    }
  };

  // Edit book
  const handleEdit = (book) => {
    setFormData({
      title: book.title,
      description: book.description,
      price: book.price,
      category: book.category,
    });
    setEditingBookId(book._id);
    setPreviewCover(`${API_URL}${book.cover}`); // Show current cover
    setCover(null); // reset file input
  };

  // Delete book
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await axios.delete(`${API_URL}/api/admin/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Book deleted successfully!");
      fetchBooks();
    } catch (err) {
      console.error("Delete Book Error:", err.response?.data || err.message);
      alert("Error deleting book");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">{editingBookId ? "Edit Book" : "Add Book"}</h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 mb-6 max-w-md"
      >
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        {/* Cover Preview */}
        {previewCover && (
          <img
            src={previewCover}
            alt="Cover Preview"
            className="w-32 h-48 object-cover mb-2 rounded"
          />
        )}

        <input type="file" onChange={handleFileChange} />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white p-2 rounded mt-2"
        >
          {loading ? "Submitting..." : editingBookId ? "Update Book" : "Create Book"}
        </button>
      </form>

      {/* Books Grid */}
      <h2 className="text-2xl font-bold mb-4">All Books</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {books.map((book) => (
          <div key={book._id} className="border rounded p-4 shadow">
            {book.cover && (
              <img
                src={`${API_URL}${book.cover}`}
                alt={book.title}
                className="w-full h-48 object-cover mb-2 rounded"
              />
            )}
            <h3 className="font-bold text-lg">{book.title}</h3>
            <p className="text-sm mb-1">{book.category}</p>
            <p className="text-sm font-semibold mb-2">${book.price}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(book)}
                className="bg-yellow-400 text-black p-1 rounded flex-1"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(book._id)}
                className="bg-red-600 text-white p-1 rounded flex-1"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

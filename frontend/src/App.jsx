import { Routes, Route, useLocation } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute";

// Layout
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import BooksPage from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Authors from "./pages/Authors";
import AuthorDetails from "./components/AuthorDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CartPage from "./pages/Cart";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import NotFound from "./pages/NotFound";
import Checkout from "./pages/Checkout";

// User Pages
import PublishBook from "./pages/PublishBook";
import Profile from "./pages/Profile";

// Admin Pages
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/Dashboard";
import AdminBooks from "./pages/BooksAdmin";
import AddBook from "./pages/AddBookAdmin";
import AdminUsers from "./pages/UsersAdmin";
import AdminOrders from "./pages/AdminOrders";
import AdminRevenue from "./pages/AdminRevenue";


// ================= Layout Wrapper =================
function Layout({ children }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <main className="min-h-screen">{children}</main>
      {!isAdminRoute && <Footer />}
    </>
  );
}

// ================= App =================
export default function App() {
  return (
    <Layout>
      <Routes>
        {/* 🌍 Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/:id" element={<AuthorDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* 🔐 Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* 👤 User Protected */}
        <Route
          path="/publishbook"
          element={
            <PrivateRoute roles={["user", "admin"]}>
              <PublishBook />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute roles={["user", "admin"]}>
              <Profile />
            </PrivateRoute>
          }
        />

        {/* 🛠 Admin Dashboard */}
        <Route
          path="/admin/*"
          element={
            <PrivateRoute roles={["admin"]}>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="books" element={<AdminBooks />} />
          <Route path="booksadd" element={<AddBook />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="revenue" element={<AdminRevenue />} />

        </Route>

        {/* ❌ 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

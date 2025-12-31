import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function AdminHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  // full avatar URL
  const avatarUrl = user?.avatar
    ? user.avatar.startsWith("http")
      ? user.avatar
      : `http://localhost:5001/${user.avatar}`
    : null;

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      {/* Left: Home + Dashboard title */}
      <div className="flex items-center gap-4">
        <Link to="/" className="text-[#0F172A] font-semibold hover:underline">
          الرئيسية
        </Link>
        <h1 className="font-semibold text-lg">Dashboard</h1>
      </div>

      {/* Right: User info + Logout */}
      <div className="flex items-center gap-4">
        {user && (
          <div className="flex items-center gap-2">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={user.name}
                className="h-8 w-8 rounded-full object-cover border"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/fallback-avatar.png";
                }}
              />
            ) : (
              <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold">
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
            )}
            <span className="text-gray-700 font-medium hidden md:block">
              مرحباً، {user.name}
            </span>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="px-3 py-1 rounded-lg border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition"
        >
          تسجيل الخروج
        </button>
      </div>
    </header>
  );
}

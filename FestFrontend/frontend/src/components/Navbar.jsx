// src/components/Navbar.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
export default function Navbar() {
  const location = useLocation();
  const hideNavbar = ["/login", "/signup"].includes(location.pathname);
  const navigate = useNavigate();
  const {isAuthenticated} = useAuthStore();
  const handlelogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  }
  if (hideNavbar) return null;

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-purple-700">🎉 Festive Hub</h1>
      <div className="space-x-4">
        <Link to="/dashboard" className="text-gray-700 hover:text-purple-700">Dashboard</Link>
        
          {!isAuthenticated ? (
          <>
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 bg-white text-purple-700 rounded-lg mr-2"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="px-4 py-2 bg-pink-500 text-white rounded-lg"
            >
              Signup
            </button>
          </>
        ) : (
          <button
            onClick={handlelogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
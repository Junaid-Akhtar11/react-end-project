import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaHome, FaUser, FaSignOutAlt } from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      <div className="nav-links">
        <Link to="/" className="nav-link">
          <FaHome /> <span>Home</span>
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" className="nav-link">
              <FaUser /> <span>{user.role === "vendor" ? "Vendor" : "Customer"} Dashboard</span>
            </Link>

            <button onClick={logout} className="btn btn-danger nav-btn" type="button">
              <FaSignOutAlt /> <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary nav-btn">
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary nav-btn">
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
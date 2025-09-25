import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token"); // ✅ remove token
    alert("You have been logged out!");
    navigate("/login"); // ✅ redirect to login page
  };

  return (
    <nav className="navbar">
      <h1 className="navbar-logo">🚍 Booking App</h1>
      <div className="navbar-links">
        <Link to="/">Home</Link>

        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link to="/trips">Trips</Link>
            <Link to="/booking">Booking</Link>
            <Link to="/mybookings">My Bookings</Link>
            <Link to="/admin">Admin</Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

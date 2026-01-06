import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./StudentNavbar.css";

const StudentNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    setUser(savedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="student-navbar">
      <div className="nav-left">
        <Link to="/student/dashboard" className="nav-brand">
          <span className="brand-icon">🎓</span>
          <span className="brand-text">Student Portal</span>
        </Link>

        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <Link 
            to="/student/dashboard" 
            className={`nav-link ${location.pathname === "/student/dashboard" ? "active dashboard" : ""}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="nav-link-icon">📊</span>
            Dashboard
          </Link>
          <Link 
            to="/student/profile" 
            className={`nav-link ${location.pathname === "/student/profile" ? "active profile" : ""}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="nav-link-icon">👤</span>
            Profile
          </Link>
        </div>
      </div>

      <div className="nav-right">
        {user && (
          <div className="user-info">
            <span>{user.username}</span>
            <span className="user-role">{user.role}</span>
          </div>
        )}
        <button onClick={handleLogout} className="logout-button">
          <span className="logout-icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default StudentNavbar;
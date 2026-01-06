// src/components/AdminNavbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className={`admin-navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-brand">
          <Link to="/admin" className="logo-link">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-title">Admin Panel</span>
              <span className="logo-subtitle">Event Management</span>
            </div>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${isMenuOpen ? "active" : ""}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? "active" : ""}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? "active" : ""}`}></span>
        </button>

        {/* Navigation Links */}
        <div className={`navbar-links ${isMenuOpen ? "open" : ""}`}>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link 
                to="/admin" 
                className={`nav-link ${isActive("/admin")}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
                <span className="nav-text">Dashboard</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/admin/create-event" 
                className={`nav-link ${isActive("/admin/create-event")}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                <span className="nav-text">Create Event</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/admin/manage-users" 
                className={`nav-link ${isActive("/admin/manage-users")}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
                <span className="nav-text">Manage Users</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/admin/reports" 
                className={`nav-link ${isActive("/admin/reports")}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                </svg>
                <span className="nav-text">Reports</span>
              </Link>
            </li>
          </ul>

          {/* User Profile & Logout */}
          <div className="navbar-user">
            <div className="user-profile">
              <div className="user-avatar">
                {user?.username?.charAt(0).toUpperCase() || "A"}
              </div>
              <div className="user-info">
                <span className="user-name">{user?.username || "Admin"}</span>
                <span className="user-role">{user?.role || "Administrator"}</span>
              </div>
            </div>
            <button 
              className="logout-btn"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <svg className="logout-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
              </svg>
              <span className="logout-text">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
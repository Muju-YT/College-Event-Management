// src/App.jsx
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import AdminDashboard from "./pages/AdminDashboard";
import CreateEvent from "./pages/CreateEvent";
import ManageUsers from "./pages/ManageUsers";
import AdminReports from "./pages/AdminReports";
import RegisterEvent from "./pages/RegisterEvent";
import Login from "./pages/Login";
import StudentNavbar from "./components/StudentNavbar";
import AdminNavbar from "./components/AdminNavbar";
import { events as defaultEvents } from "./data/events";

const EVENTS_KEY = "events";

const App = () => {
  const location = useLocation();

  useEffect(() => {
    const savedEvents = localStorage.getItem(EVENTS_KEY);
    if (!savedEvents) {
      localStorage.setItem(EVENTS_KEY, JSON.stringify(defaultEvents));
    }
  }, []);

  const user = JSON.parse(localStorage.getItem("user")); // get logged-in user

  return (
    <>
      {/* Show navbar based on role */}
      {location.pathname !== "/" && user?.role === "student" && <StudentNavbar />}
      {location.pathname !== "/" && user?.role === "admin" && <AdminNavbar />}

      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Student routes */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/create-event" element={<CreateEvent />} />
        <Route path="/admin/manage-users" element={<ManageUsers />} />
        <Route path="/admin/reports" element={<AdminReports />} />


        {/* Event Registration */}
        <Route path="/register/:id" element={<RegisterEvent />} />
      </Routes>
    </>
  );
};

export default App;

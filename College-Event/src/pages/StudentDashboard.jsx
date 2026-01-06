// src/pages/StudentDashboard.jsx
import React, { useState, useEffect } from "react";
import EventList from "../components/EventList";
import { getEventStatus } from "../utils/helpers";
import "./StudentDashboard.css";

const EVENTS_KEY = "events";
const REGISTER_KEY = "registeredEvents";

const StudentDashboard = () => {
  const [events, setEvents] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentStudent, setCurrentStudent] = useState(null);

  // Load logged-in student
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setCurrentStudent(JSON.parse(user));
  }, []);

  // Load events & registrations
  useEffect(() => {
    const savedEvents = localStorage.getItem(EVENTS_KEY);
    const savedRegistered = localStorage.getItem(REGISTER_KEY);

    setEvents(savedEvents ? JSON.parse(savedEvents) : []);
    setRegisteredEvents(savedRegistered ? JSON.parse(savedRegistered) : []);
  }, []);

  // Save registered events
  useEffect(() => {
    localStorage.setItem(REGISTER_KEY, JSON.stringify(registeredEvents));
  }, [registeredEvents]);

  // Handle registration
  const handleRegister = (id) => {
    if (!currentStudent) return alert("Student not logged in!");

    const updatedEvents = events.map((event) => {
      if (event.id === id) {
        if (event.registeredCount >= event.capacity) {
          alert("No seats available!");
          return event;
        }

        const alreadyRegistered = event.registeredStudents?.some(
          (stu) => stu.id === currentStudent.id
        );
        if (alreadyRegistered) {
          alert("You already registered for this event");
          return event;
        }

        return {
          ...event,
          registeredCount: event.registeredCount + 1,
          registeredStudents: [
            ...(event.registeredStudents || []),
            currentStudent,
          ],
        };
      }
      return event;
    });

    setEvents(updatedEvents);
    setRegisteredEvents([...registeredEvents, id]);
    localStorage.setItem(EVENTS_KEY, JSON.stringify(updatedEvents));
  };

  // Filter & search events
  const filteredEvents = events
    .filter((e) =>
      departmentFilter === "All" ? true : e.department === departmentFilter
    )
    .filter((e) =>
      statusFilter === "All" ? true : getEventStatus(e.date) === statusFilter
    )
    .filter((e) =>
      e.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  if (!currentStudent) return <p>Loading...</p>;

  return (
    <div className="dashboard">
      <h1>Welcome, {currentStudent.username}</h1>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search events by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Department Filter */}
      <div className="filter-box">
        <h3>Filter by Department</h3>

        <button type="button" onClick={() => setDepartmentFilter("All")}>All</button>
        <button type="button" onClick={() => setDepartmentFilter("Computer Science")}>
          Computer Science
        </button>
        <button type="button" onClick={() => setDepartmentFilter("Commerce")}>
          Commerce
        </button>
        <button type="button" onClick={() => setDepartmentFilter("Accounting")}>
          Accounting
        </button>
      </div>

      {/* Status Filter */}
      <div className="filter-box">
        <h3>Filter by Status</h3>

        <button type="button" onClick={() => setStatusFilter("All")}>All</button>
        <button type="button" onClick={() => setStatusFilter("Upcoming")}>Upcoming</button>
        <button type="button" onClick={() => setStatusFilter("Ongoing")}>Ongoing</button>
        <button type="button" onClick={() => setStatusFilter("Completed")}>Completed</button>
      </div>

      <EventList
        events={filteredEvents}
        registeredEvents={registeredEvents}
        onRegister={handleRegister}
      />
    </div>
  );
};

export default StudentDashboard;

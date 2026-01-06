// src/pages/StudentProfile.jsx
import React, { useState, useEffect } from "react";
import { EVENTS_KEY, REGISTER_KEY } from "../utils/constants"; // Optional: define constants
import { getEventStatus } from "../utils/helpers";
import "./StudentProfile.css";

const currentStudent = {
  id: "STU001",
  name: "Demo Student",
  department: "Computer Science",
  year: "3rd",
};

const StudentProfile = () => {
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [allEvents, setAllEvents] = useState([]);

  useEffect(() => {
    const savedEvents = localStorage.getItem(EVENTS_KEY);
    const savedRegisteredIds = localStorage.getItem(REGISTER_KEY);

    const events = savedEvents ? JSON.parse(savedEvents) : [];
    const registeredIds = savedRegisteredIds ? JSON.parse(savedRegisteredIds) : [];

    setAllEvents(events);

    // Get registered event objects
    const studentEvents = events.filter((e) => registeredIds.includes(e.id));
    setRegisteredEvents(studentEvents);
  }, []);

  return (
    <div className="profile-page">
      <h1>Student Profile</h1>

      {/* Student Info */}
      <div className="student-info" style={{ marginBottom: "20px" }}>
        <p><strong>Name:</strong> {currentStudent.name}</p>
        <p><strong>ID:</strong> {currentStudent.id}</p>
        <p><strong>Department:</strong> {currentStudent.department}</p>
        <p><strong>Year:</strong> {currentStudent.year}</p>
      </div>

      {/* Registered Events */}
      <h2>Registered Events</h2>
      {registeredEvents.length === 0 ? (
        <p>You have not registered for any events yet.</p>
      ) : (
        <ul>
          {registeredEvents.map((event) => (
            <li key={event.id} style={{ marginBottom: "10px" }}>
              <strong>{event.name}</strong> ({event.department}) - {event.date} -{" "}
              <span
                style={{
                  color:
                    getEventStatus(event.date) === "Upcoming"
                      ? "green"
                      : getEventStatus(event.date) === "Ongoing"
                      ? "orange"
                      : "gray",
                }}
              >
                {getEventStatus(event.date)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentProfile;

// src/pages/CreateEvent.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateEvent.css";

const EVENTS_KEY = "events";

const CreateEvent = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    department: "Computer Science",
    date: "",
    description: "",
    capacity: 10,
  });

  // Load existing events from localStorage
  useEffect(() => {
    const savedEvents = localStorage.getItem(EVENTS_KEY);
    if (savedEvents) setEvents(JSON.parse(savedEvents));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "capacity" ? parseInt(value) : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEvent = {
      id: Date.now(),
      name: form.name,
      department: form.department,
      date: form.date,
      description: form.description,
      capacity: form.capacity,
      registeredCount: 0,
      registeredStudents: [],
      status: "upcoming",  
    };

    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem(EVENTS_KEY, JSON.stringify(updatedEvents));

    alert("Event created successfully!");
    navigate("/admin"); // Go back to admin dashboard
  };

  return (
    <>
      <div className="create-event">
        <h1>Create New Event</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Event Name:
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Department:
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
            >
              <option value="Computer Science">Computer Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Accounting">Accounting</option>
            </select>
          </label>

          <label>
            Date:
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Description:
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Capacity:
            <input
              type="number"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
              min={1}
              required
            />
          </label>

          <button type="submit">Create Event</button>
        </form>
      </div>
    </>
  );
};

export default CreateEvent;

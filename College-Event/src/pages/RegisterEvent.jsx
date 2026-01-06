import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { events as defaultEvents } from "../data/events";

const EVENTS_KEY = "events";

const RegisterEvent = ({ isAdmin = false }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [eventData, setEventData] = useState({
    name: "",
    department: "",
    date: "",
    description: "",
    capacity: 0,
    registeredCount: 0,
  });

  useEffect(() => {
    const savedEvents = localStorage.getItem(EVENTS_KEY);
    const parsedEvents = savedEvents ? JSON.parse(savedEvents) : defaultEvents;
    setEvents(parsedEvents);

    if (!isAdmin && id) {
      const ev = parsedEvents.find(e => e.id === parseInt(id));
      if (ev) setEventData(ev);
    }
  }, [id, isAdmin]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isAdmin) {
      const newEvent = {
        ...eventData,
        id: Date.now(),
        registeredCount: 0,
      };
      const updatedEvents = [...events, newEvent];
      setEvents(updatedEvents);
      localStorage.setItem(EVENTS_KEY, JSON.stringify(updatedEvents));
      alert("Event created successfully!");
      navigate("/admin");
    } else {
      alert("Student registration not implemented yet"); // can handle student registration here
    }
  };

  return (
    <>
      <Navbar />
      <div className="register-event">
        <h1>{isAdmin ? "Create New Event" : eventData.name}</h1>

        {isAdmin ? (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Event Name"
              value={eventData.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={eventData.department}
              onChange={handleChange}
              required
            />
            <input
              type="date"
              name="date"
              value={eventData.date}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={eventData.description}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="capacity"
              placeholder="Capacity"
              value={eventData.capacity}
              onChange={handleChange}
              required
            />
            <button type="submit">Create Event</button>
          </form>
        ) : (
          <>
            <p><strong>Department:</strong> {eventData.department}</p>
            <p><strong>Date:</strong> {eventData.date}</p>
            <p>{eventData.description}</p>
            <p>Seats: {eventData.registeredCount} / {eventData.capacity}</p>
            <button>Register</button>
          </>
        )}
      </div>
    </>
  );
};

export default RegisterEvent;

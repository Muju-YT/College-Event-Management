import React from "react";
import "./EventCard.css";
import { getEventStatus } from "../utils/helpers";

const EventCard = ({
  event,
  isRegistered,
  onRegister,
  isAdmin,
  onEdit,
  onDelete,
  onViewStudents, // ✅ make sure this is passed
}) => {
  const status = getEventStatus(event.date);

  return (
    <div className="event-card">
      <h3>{event.name}</h3>

      <p>
        <strong>Department:</strong> {event.department}
      </p>
      <p>
        <strong>Date:</strong> {event.date}
      </p>
      <p>{event.description}</p>

      <div className="seats-container">
        <div className="seats-info">
          <strong>Seats:</strong> 
          <span>{event.registeredCount} / {event.capacity}</span>
        </div>
        <div className="seats-progress">
          <div 
            className="seats-progress-fill"
            style={{
              width: `${(event.registeredCount / event.capacity) * 100}%`
            }}
          />
        </div>
      </div>

      <p>
        <strong>Status:</strong>{" "}
        <span className={`status-badge ${status.toLowerCase()}`}>
          {status}
        </span>
      </p>

      {/* STUDENT REGISTER BUTTON */}
      {onRegister && (
        <button
          disabled={isRegistered || event.registeredCount >= event.capacity}
          onClick={() => onRegister(event.id)}
        >
          {isRegistered
            ? "Registered"
            : event.registeredCount >= event.capacity
            ? "Full"
            : "Register"}
        </button>
      )}

      {/* ADMIN BUTTONS */}
      {isAdmin && (
        <div className="admin-buttons">
          <button onClick={() => onEdit(event)}>✏ Edit</button>
          <button onClick={() => onDelete(event.id)}>🗑 Delete</button>
          <button onClick={() => onViewStudents(event)}>👥 View Registered Students</button>
        </div>
      )}
    </div>
  );
};

export default EventCard;

import React from "react";
import EventCard from "./EventCard";
import "./EventList.css";

const EventList = ({
  events,
  registeredEvents = [],
  onRegister,
  isAdmin = false,
  onEdit,
  onDelete,
  onViewStudents, // ✅ new prop
}) => {
  if (!events.length) return <p>No events available</p>;

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          isRegistered={registeredEvents.includes(event.id)}
          onRegister={onRegister}
          isAdmin={isAdmin}
          onEdit={onEdit}
          onDelete={onDelete}
          onViewStudents={onViewStudents} // ✅ pass to EventCard
        />
      ))}
    </div>
  );
};

export default EventList;

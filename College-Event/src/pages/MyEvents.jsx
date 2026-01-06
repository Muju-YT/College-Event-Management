import React, { useState, useEffect } from "react";
import EventList from "../components/EventList";
import Navbar from "../components/Navbar";

const REGISTER_KEY = "registeredEvents";
const EVENTS_KEY = "events";

const MyEvents = () => {
  const [events, setEvents] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);

  // Load all events and registered events
  useEffect(() => {
    const allEvents = JSON.parse(localStorage.getItem(EVENTS_KEY)) || [];
    const registered = JSON.parse(localStorage.getItem(REGISTER_KEY)) || [];
    setEvents(allEvents);
    setRegisteredEvents(registered);
  }, []);

  // Update localStorage whenever student unregisters
  useEffect(() => {
    localStorage.setItem(REGISTER_KEY, JSON.stringify(registeredEvents));
  }, [registeredEvents]);

  const handleUnregister = (id) => {
    setRegisteredEvents(registeredEvents.filter((e) => e !== id));
  };

  const registeredEventList = events.filter((event) =>
    registeredEvents.includes(event.id)
  );

  return (
    <div>
      <h1>My Registered Events</h1>
      {registeredEventList.length > 0 ? (
        <EventList
          events={registeredEventList}
          registeredEvents={registeredEvents}
          onRegister={handleUnregister} // now acts as "unregister"
        />
      ) : (
        <p>You have not registered for any events yet.</p>
      )}
    </div>
  );
};

export default MyEvents;

import React, { useState, useEffect } from "react";
import EventList from "../components/EventList";
import { useNavigate } from "react-router-dom";
import RegisteredStudentsModal from "../components/RegisteredStudentsModal";
import "./AdminDashboard.css";

const EVENTS_KEY = "events";

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [viewingStudentsEvent, setViewingStudentsEvent] = useState(null);
  const [stats, setStats] = useState({ total: 0, upcoming: 0, past: 0 });
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const savedEvents = localStorage.getItem(EVENTS_KEY);
    const parsedEvents = savedEvents ? JSON.parse(savedEvents) : [];
    setEvents(parsedEvents);
    calculateStats(parsedEvents);
  }, []);

  useEffect(() => {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
    calculateStats(events);
  }, [events]);

  const calculateStats = (eventList) => {
    const now = new Date();
    const upcoming = eventList.filter(
      (event) => new Date(event.date) > now
    ).length;
    const past = eventList.filter(
      (event) => new Date(event.date) <= now
    ).length;

    setStats({
      total: eventList.length,
      upcoming,
      past,
    });
  };

  const editEvent = (event) => {
    setEditingEvent({ ...event });
  };

  const saveEdit = () => {
    if (
      !editingEvent.name?.trim() ||
      !editingEvent.date ||
      editingEvent.capacity <= 0
    ) {
      alert("Please fill in all fields correctly");
      return;
    }

    setEvents(
      events.map((ev) => (ev.id === editingEvent.id ? editingEvent : ev))
    );
    setEditingEvent(null);
  };

  const deleteEvent = (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    setEvents(events.filter((ev) => ev.id !== id));
  };

  const viewRegisteredStudents = (event) => {
    setViewingStudentsEvent(event);
  };

  const closeStudentsModal = () => {
    setViewingStudentsEvent(null);
  };

  const getFilteredEvents = () => {
    const now = new Date();
    switch (activeTab) {
      case "upcoming":
        return events.filter((event) => new Date(event.date) > now);
      case "past":
        return events.filter((event) => new Date(event.date) <= now);
      default:
        return events;
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Admin Dashboard</h1>
          <p className="subtitle">Manage all events and student registrations</p>
        </div>
        <div className="user-info">
          <div className="user-avatar">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon total">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Events</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon upcoming">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>{stats.upcoming}</h3>
            <p>Upcoming Events</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon past">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.97 16.95L10 13.87V7h2v5.76l4.03 2.49-1.06 1.7zM22 12c0 5.51-4.49 10-10 10S2 17.51 2 12h1c0 4.96 4.04 9 9 9s9-4.04 9-9-4.04-9-9-9C8.81 3 5.92 4.64 4.28 7.38c-.11.18-.22.36-.33.54l1.42.94c.1-.15.2-.31.3-.47C7.35 5.57 9.85 4 12 4c4.41 0 8 3.59 8 8z"/>
            </svg>
          </div>
          <div className="stat-info">
            <h3>{stats.past}</h3>
            <p>Past Events</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-header">
          <div className="tab-navigation">
            <button
              className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All Events
            </button>
            <button
              className={`tab-btn ${activeTab === "upcoming" ? "active" : ""}`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </button>
            <button
              className={`tab-btn ${activeTab === "past" ? "active" : ""}`}
              onClick={() => setActiveTab("past")}
            >
              Past Events
            </button>
          </div>
          <button
            className="primary-btn"
            onClick={() => navigate("/admin/create-event")}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
            </svg>
            Add New Event
          </button>
        </div>

        <div className="events-container">
          <EventList
            events={getFilteredEvents()}
            isAdmin
            onEdit={editEvent}
            onDelete={deleteEvent}
            onViewStudents={viewRegisteredStudents}
          />
        </div>
      </div>

      {/* Edit Event Modal */}
      {editingEvent && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Edit Event</h2>
              <button
                className="close-btn"
                onClick={() => setEditingEvent(null)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Event Name</label>
                <input
                  type="text"
                  value={editingEvent.name}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, name: e.target.value })
                  }
                  placeholder="Enter event name"
                />
              </div>
              <div className="form-group">
                <label>Event Date</label>
                <input
                  type="date"
                  value={editingEvent.date}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, date: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Capacity</label>
                <input
                  type="number"
                  value={editingEvent.capacity}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      capacity: +e.target.value,
                    })
                  }
                  min="1"
                  placeholder="Maximum attendees"
                />
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <textarea
                  value={editingEvent.description || ""}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter event description"
                  rows="3"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="secondary-btn" onClick={() => setEditingEvent(null)}>
                Cancel
              </button>
              <button className="primary-btn" onClick={saveEdit}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Registered Students Modal */}
      {viewingStudentsEvent && (
        <RegisteredStudentsModal
          event={viewingStudentsEvent}
          onClose={closeStudentsModal}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
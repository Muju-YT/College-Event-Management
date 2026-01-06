import React, { useEffect, useState } from "react";
import { getEventStatus } from "../utils/helpers";
import "./AdminReports.css";

const EVENTS_KEY = "events";

const AdminReports = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const savedEvents = JSON.parse(localStorage.getItem(EVENTS_KEY)) || [];
    setEvents(savedEvents);
  }, []);

  // 📊 Calculations
  const totalEvents = events.length;
  const totalRegistrations = events.reduce((sum, e) => sum + (e.registeredCount || 0), 0);
  const totalCapacity = events.reduce((sum, e) => sum + (e.capacity || 0), 0);
  const fillRate = totalCapacity > 0 ? ((totalRegistrations / totalCapacity) * 100).toFixed(1) : 0;

  const statusCount = { Upcoming: 0, Ongoing: 0, Completed: 0 };
  const departmentStats = {};

  events.forEach((e) => {
    const status = getEventStatus(e.date);
    statusCount[status]++;
    
    // Department stats
    if (!departmentStats[e.department]) {
      departmentStats[e.department] = { count: 0, registrations: 0 };
    }
    departmentStats[e.department].count++;
    departmentStats[e.department].registrations += e.registeredCount || 0;
  });

  return (
    <div className="admin-reports">
      <h1>📊 Admin Reports</h1>

      {/* Summary Cards */}
      <div className="report-cards">
        <div className="card">
          Total Events<br /><strong>{totalEvents}</strong>
        </div>
        <div className="card">
          Total Registrations<br /><strong>{totalRegistrations}</strong>
        </div>
        <div className="card">
          Total Capacity<br /><strong>{totalCapacity}</strong>
        </div>
        <div className="card">
          Fill Rate<br /><strong>{fillRate}%</strong>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="status-cards">
        <div className="status upcoming">Upcoming: {statusCount.Upcoming}</div>
        <div className="status ongoing">Ongoing: {statusCount.Ongoing}</div>
        <div className="status completed">Completed: {statusCount.Completed}</div>
      </div>

      {/* Department Stats */}
      <h2>🏫 Department-wise Analysis</h2>
      <div className="stats-summary">
        {Object.entries(departmentStats).map(([dept, stats]) => (
          <div className="stat-item" key={dept}>
            <h3>{dept}</h3>
            <div className="value">{stats.count}</div>
            <div className="label">Events</div>
            <div className="value">{stats.registrations}</div>
            <div className="label">Total Registrations</div>
          </div>
        ))}
      </div>

      {/* Event-wise Table */}
      <h2>📋 Event-wise Registration</h2>
      
      {events.length === 0 ? (
        <div className="empty-reports">
          <div className="empty-reports-icon">📊</div>
          <p>No events found. Create events to see reports.</p>
        </div>
      ) : (
        <div className="report-table-container">
          <table className="report-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Department</th>
                <th>Date</th>
                <th>Status</th>
                <th>Registered</th>
                <th>Capacity</th>
                <th>Fill Rate</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => {
                const status = getEventStatus(e.date);
                const eventFillRate = e.capacity > 0 ? ((e.registeredCount / e.capacity) * 100).toFixed(1) : 0;
                
                return (
                  <tr key={e.id}>
                    <td>{e.name}</td>
                    <td>{e.department}</td>
                    <td>{e.date}</td>
                    <td>
                      <span className={`status-badge ${status.toLowerCase()}`}>
                        {status}
                      </span>
                    </td>
                    <td>{e.registeredCount || 0}</td>
                    <td>{e.capacity}</td>
                    <td>
                      <div className="registration-progress">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill"
                            style={{ width: `${eventFillRate}%` }}
                          />
                        </div>
                        <span className="progress-text">{eventFillRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminReports;
import React, { useState } from "react";
import "./EventForm.css";

const EventForm = ({ onSubmit, initialData = {} }) => {
  const [name, setName] = useState(initialData.name || "");
  const [department, setDepartment] = useState(initialData.department || "");
  const [date, setDate] = useState(initialData.date || "");
  const [description, setDescription] = useState(initialData.description || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, department, date, description, id: initialData.id || Date.now() });
    setName(""); setDepartment(""); setDate(""); setDescription("");
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Event Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
      <button type="submit">Save Event</button>
    </form>
  );
};

export default EventForm;

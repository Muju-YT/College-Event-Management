import React from "react";
import "./RegisteredStudentsModal.css"; // optional CSS

const RegisteredStudentsModal = ({ event, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Registered Students – {event.name}</h3>

        {event.registeredStudents?.length > 0 ? (
          <ul>
            {event.registeredStudents.map((stu) => (
              <li key={stu.id}>
                {stu.name} ({stu.department} - {stu.year})
              </li>
            ))}
          </ul>
        ) : (
          <p>No students registered yet.</p>
        )}

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default RegisteredStudentsModal;

import React, { useEffect, useState } from "react";
import "./ManageUsers.css";

const USERS_KEY = "users";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  // Load users
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    setUsers(savedUsers);
  }, []);

  // Calculate stats
  const adminCount = users.filter(u => u.role === "admin").length;
  const studentCount = users.filter(u => u.role === "student").length;

  // Delete user
  const handleDelete = (username) => {
    setUserToDelete(username);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    const updatedUsers = users.filter((u) => u.username !== userToDelete);
    setUsers(updatedUsers);
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    setShowConfirm(false);
    setUserToDelete(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setUserToDelete(null);
  };

  return (
    <div className="manage-users">
      <h1>Manage Users</h1>

      {/* Stats Header */}
      <div className="stats-header">
        <div className="stat-card stat-total">
          <div className="stat-value">{users.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card stat-admin">
          <div className="stat-value">{adminCount}</div>
          <div className="stat-label">Administrators</div>
        </div>
        <div className="stat-card stat-student">
          <div className="stat-value">{studentCount}</div>
          <div className="stat-label">Students</div>
        </div>
      </div>

      {users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👤</div>
          <p>No users found. All users will appear here.</p>
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={index}>
                  <td>{user.username}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(user.username)}
                      className="delete-btn"
                    >
                      Delete User
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-modal">
            <h3>Confirm Delete</h3>
            <p>
              Are you sure you want to delete user <strong>{userToDelete}</strong>?
              This action cannot be undone.
            </p>
            <div className="modal-buttons">
              <button onClick={cancelDelete} className="cancel-btn">
                Cancel
              </button>
              <button onClick={confirmDelete} className="confirm-delete-btn">
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
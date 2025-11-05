import React, { useState } from "react";

const WorkLogs = ({ onHomeClick, onLogout }) => {
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    task: "",
    hours: "",
    notes: "",
  });

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Add log
  const handleAddLog = () => {
    const { date, task, hours, notes } = formData;
    if (!date || !task || !hours) {
      alert("Please fill in Date, Task, and Hours fields!");
      return;
    }
    const newLog = { id: Date.now(), ...formData };
    setLogs([...logs, newLog]);
    setFormData({ date: "", task: "", hours: "", notes: "" });
  };

  // ✅ Delete log
  const handleDeleteLog = (id) => {
    setLogs(logs.filter((log) => log.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🗂️ Work Logs</h1>
      <p style={styles.subtext}>Track your daily work activities and hours here.</p>

      {/* Add Log Form */}
      <div style={styles.formContainer}>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="task"
          placeholder="Task description..."
          value={formData.task}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="number"
          name="hours"
          placeholder="Hours spent"
          value={formData.hours}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="notes"
          placeholder="Additional notes (optional)"
          value={formData.notes}
          onChange={handleChange}
          style={styles.input}
        />
        <button onClick={handleAddLog} style={styles.addButton}>
          ➕ Add Work Log
        </button>
      </div>

      {/* Logs List */}
      <div style={styles.logsContainer}>
        <h2 style={styles.subheading}>📅 Logged Entries</h2>
        {logs.length === 0 ? (
          <p>No work logs added yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Task</th>
                <th>Hours</th>
                <th>Notes</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td>{log.date}</td>
                  <td>{log.task}</td>
                  <td>{log.hours}</td>
                  <td>{log.notes}</td>
                  <td>
                    <button
                      onClick={() => handleDeleteLog(log.id)}
                      style={styles.deleteButton}
                    >
                      ❌ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Navigation */}
      <div style={styles.navButtons}>
        <button onClick={onHomeClick} style={styles.navButton}>
          🏠 Back to Dashboard
        </button>
        <button onClick={onLogout} style={styles.navButton}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default WorkLogs;

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "2em",
    color: "#007bff",
  },
  subtext: {
    color: "#555",
    marginBottom: "20px",
  },
  formContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    flex: "1 1 180px",
  },
  addButton: {
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  logsContainer: {
    marginTop: "20px",
  },
  subheading: {
    color: "#333",
    marginBottom: "10px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  navButtons: {
    display: "flex",
    gap: "15px",
    marginTop: "30px",
  },
  navButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "10px 15px",
    cursor: "pointer",
  },
};

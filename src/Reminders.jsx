import React, { useState } from "react";

const Reminders = ({ onHomeClick, onLogout }) => {
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleAddReminder = () => {
    if (newReminder.trim() === "" || deadline.trim() === "") {
      alert("Please fill both the reminder and deadline!");
      return;
    }

    const newItem = {
      id: Date.now(),
      text: newReminder,
      deadline,
    };

    setReminders([...reminders, newItem]);
    setNewReminder("");
    setDeadline("");
  };

  const handleDelete = (id) => {
    setReminders(reminders.filter((item) => item.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>⏰ Reminders</h1>
      <p style={styles.subtext}>
        Manage your daily and project-related reminders here.
      </p>

      {/* Reminder Creation Section */}
      <div style={styles.form}>
        <input
          type="text"
          placeholder="Enter reminder title"
          value={newReminder}
          onChange={(e) => setNewReminder(e.target.value)}
          style={styles.input}
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleAddReminder} style={styles.addButton}>
          ➕ Add Reminder
        </button>
      </div>

      {/* Reminders List */}
      <div style={styles.list}>
        {reminders.length === 0 ? (
          <p style={styles.empty}>No reminders added yet.</p>
        ) : (
          reminders.map((item) => (
            <div key={item.id} style={styles.reminderCard}>
              <div>
                <h3 style={styles.reminderTitle}>{item.text}</h3>
                <p style={styles.reminderDeadline}>
                  🗓 Deadline: {item.deadline}
                </p>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                style={styles.deleteButton}
              >
                ❌
              </button>
            </div>
          ))
        )}
      </div>

      {/* Navigation Buttons */}
      <div style={styles.buttonContainer}>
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

export default Reminders;

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "2em",
    color: "#007bff",
    marginBottom: "10px",
    textTransform: "lowercase",
  },
  subtext: {
    color: "#555",
    marginBottom: "30px",
  },
  form: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "25px",
  },
  input: {
    padding: "10px",
    fontSize: "1em",
    border: "1px solid #ccc",
    borderRadius: "6px",
    flex: "1",
  },
  addButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1em",
  },
  list: {
    marginTop: "20px",
  },
  reminderCard: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  reminderTitle: {
    margin: "0 0 5px 0",
    color: "#333",
  },
  reminderDeadline: {
    margin: 0,
    color: "#777",
    fontSize: "0.9em",
  },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    border: "none",
    color: "#fff",
    borderRadius: "5px",
    padding: "6px 10px",
    cursor: "pointer",
  },
  buttonContainer: {
    marginTop: "30px",
    display: "flex",
    gap: "15px",
  },
  navButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    padding: "10px 15px",
    cursor: "pointer",
  },
  empty: {
    color: "#777",
    fontStyle: "italic",
  },
};

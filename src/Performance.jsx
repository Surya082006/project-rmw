import React, { useState } from "react";

const Performance = ({ onHomeClick, onLogout }) => {
  const [stats, setStats] = useState({
    completedTasks: 12,
    activeProjects: 3,
    goalsAchieved: 4,
  });

  const [newGoal, setNewGoal] = useState("");
  const [progress, setProgress] = useState(60);
  const [goals, setGoals] = useState([]); // ✅ store all goals

  const handleAddGoal = () => {
    if (newGoal.trim() === "") {
      alert("Please enter a goal before adding!");
      return;
    }

    // Add goal to list
    setGoals([...goals, newGoal]);

    // Update stats (optional)
    setStats({
      ...stats,
      goalsAchieved: stats.goalsAchieved + 1,
    });

    setNewGoal("");
  };

  const handleProgressChange = (e) => {
    setProgress(e.target.value);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📊 Performance Dashboard</h1>
      <p style={styles.subtext}>
        Track your productivity, project stats, and goals here.
      </p>

      {/* Stats Section */}
      <div style={styles.statsGrid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>✅ Completed Tasks</h3>
          <p style={styles.cardValue}>{stats.completedTasks}</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🚀 Active Projects</h3>
          <p style={styles.cardValue}>{stats.activeProjects}</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🎯 Goals Achieved</h3>
          <p style={styles.cardValue}>{stats.goalsAchieved}</p>
        </div>
      </div>

      {/* Goal Section */}
      <div style={styles.goalSection}>
        <h2 style={styles.subheading}>Set a New Goal</h2>
        <input
          type="text"
          placeholder="Enter your goal..."
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleAddGoal} style={styles.addButton}>
          ➕ Add Goal
        </button>

        {/* ✅ Display added goals */}
        {goals.length > 0 && (
          <div style={styles.goalList}>
            <h3 style={{ color: "#007bff" }}>Your Goals:</h3>
            <ul style={styles.list}>
              {goals.map((goal, index) => (
                <li key={index} style={styles.goalItem}>
                  🎯 {goal}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Progress Section */}
      <div style={styles.progressSection}>
        <h2 style={styles.subheading}>Progress Overview</h2>
        <p>Overall Performance Progress: {progress}%</p>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleProgressChange}
          style={styles.slider}
        />
        <div style={styles.progressBar}>
          <div style={{ ...styles.progressFill, width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Navigation */}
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

export default Performance;

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f7f9fc",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "2em",
    color: "#007bff",
    marginBottom: "10px",
  },
  subtext: {
    color: "#555",
    marginBottom: "30px",
  },
  statsGrid: {
    display: "flex",
    gap: "20px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#fff",
    flex: "1",
    minWidth: "200px",
    textAlign: "center",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  cardTitle: {
    color: "#333",
    marginBottom: "10px",
  },
  cardValue: {
    fontSize: "1.8em",
    color: "#007bff",
    fontWeight: "bold",
  },
  goalSection: {
    marginBottom: "40px",
  },
  subheading: {
    marginBottom: "10px",
    color: "#333",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    width: "60%",
    marginRight: "10px",
  },
  addButton: {
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  goalList: {
    marginTop: "20px",
  },
  list: {
    listStyleType: "none",
    paddingLeft: "0",
  },
  goalItem: {
    backgroundColor: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
    marginBottom: "10px",
    color: "#333",
  },
  progressSection: {
    marginBottom: "40px",
  },
  slider: {
    width: "100%",
    margin: "10px 0",
  },
  progressBar: {
    width: "100%",
    height: "20px",
    backgroundColor: "#e0e0e0",
    borderRadius: "10px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#007bff",
    transition: "width 0.3s ease",
  },
  buttonContainer: {
    display: "flex",
    gap: "15px",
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

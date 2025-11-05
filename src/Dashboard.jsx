import React, { useState } from 'react';

const Dashboard = ({
  onLogout,
  onProjectsClick,
  onSettingsClick,
  onRemindersClick,
  onPerformanceClick,
  onWorkLogsClick,
  userName,
  userUniversity,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "📢 Research paper submission due next week",
    "🧠 New AI project idea uploaded by your team",
    "📅 Meeting scheduled with your mentor tomorrow",
    "✅ You completed 80% of your project tasks!",
  ];

  const toggleNotifications = () => setShowNotifications(!showNotifications);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logoSection}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>⚡</span>
          <h2 style={styles.logoText}>synergy dashboard</h2>
        </div>

        <div style={styles.profileSection}>
          <div style={{ position: 'relative' }}>
            <span style={styles.notification} onClick={toggleNotifications}>🔔</span>
            {showNotifications && (
              <div style={styles.notificationBox}>
                <h4 style={styles.notificationHeader}>Notifications</h4>
                {notifications.map((note, index) => (
                  <p key={index} style={styles.notificationItem}>{note}</p>
                ))}
              </div>
            )}
          </div>
          <div style={styles.profileInfo}>
            <span style={styles.profileName}>{userName || "Guest User"}</span>
            <span style={styles.profileSubtitle}>
              {userUniversity || "No University Info"}
            </span>
          </div>
          <button onClick={onLogout} style={styles.logoutButton}>logout</button>
        </div>
      </header>

      <main style={styles.main}>
        <h1 style={styles.welcome}>welcome back 👋</h1>
        <p style={styles.description}>
          this is your personal dashboard — from here, you can manage your projects,
          track tasks, and monitor your progress.
        </p>

        <div style={styles.cardContainer}>
          <div style={styles.card} onClick={onProjectsClick}>
            <h3 style={styles.cardTitle}>📁 projects</h3>
            <p style={styles.cardText}>view and manage your ongoing projects.</p>
          </div>

          <div style={styles.card} onClick={onRemindersClick}>
            <h3 style={styles.cardTitle}>⏰ reminders</h3>
            <p style={styles.cardText}>set and view your daily reminders.</p>
          </div>

          <div style={styles.card} onClick={onPerformanceClick}>
            <h3 style={styles.cardTitle}>📊 performance</h3>
            <p style={styles.cardText}>check your progress and reports.</p>
          </div>

          <div style={styles.card} onClick={onWorkLogsClick}>
            <h3 style={styles.cardTitle}>📝 worklogs</h3>
            <p style={styles.cardText}>record your daily tasks and work activities.</p>
          </div>

          <div style={styles.card} onClick={onSettingsClick}>
            <h3 style={styles.cardTitle}>⚙ settings</h3>
            <p style={styles.cardText}>customize your dashboard preferences and profile.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

const styles = {
  page: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f6f9',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    borderBottom: '1px solid #ddd',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
  },
  logoSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    fontSize: '1.6em',
  },
  logoText: {
    margin: 0,
    fontSize: '1.3em',
    fontWeight: 'bold',
    textTransform: 'lowercase',
  },
  profileSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  notification: {
    fontSize: '1.3em',
    cursor: 'pointer',
  },
  notificationBox: {
    position: 'absolute',
    top: '30px',
    right: 0,
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    width: '250px',
    padding: '10px',
    zIndex: 10,
  },
  notificationHeader: {
    margin: '5px 0 10px 0',
    fontSize: '1em',
    fontWeight: 'bold',
    color: '#007bff',
    borderBottom: '1px solid #eee',
    paddingBottom: '5px',
  },
  notificationItem: {
    margin: '5px 0',
    fontSize: '0.9em',
    color: '#333',
  },
  profileInfo: {
    textAlign: 'right',
  },
  profileName: {
    fontWeight: 'bold',
    fontSize: '1em',
  },
  profileSubtitle: {
    display: 'block',
    fontSize: '0.85em',
    color: '#777',
  },
  logoutButton: {
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    padding: '8px 15px',
    cursor: 'pointer',
    fontSize: '0.95em',
    transition: 'background-color 0.3s ease',
  },
  main: {
    flex: 1,
    padding: '40px 60px',
  },
  welcome: {
    fontSize: '2em',
    color: '#333',
    marginBottom: '10px',
    textTransform: 'lowercase',
  },
  description: {
    color: '#555',
    marginBottom: '40px',
    lineHeight: '1.6',
    textTransform: 'lowercase',
  },
  cardContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '35px',
  },
  card: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    textAlign: 'left',
    cursor: 'pointer',
  },
  cardTitle: {
    margin: '0 0 10px 0',
    fontSize: '1.2em',
    color: '#007bff',
    textTransform: 'lowercase',
  },
  cardText: {
    margin: 0,
    color: '#555',
    textTransform: 'lowercase',
  },
};

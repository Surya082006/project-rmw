import React from "react";

const ResearchProjects = ({ onHomeClick, onLogout, onNewResearchClick }) => {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logoSection}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>⚡</span>
          <h2 style={styles.logoText}>synergy dashboard</h2>
        </div>

        <div style={styles.profileSection}>
          <span style={styles.notification}>🔔</span>
          <div style={styles.profileInfo}>
            <span style={styles.profileName}>Guest user</span>
            <span style={styles.profileSubtitle}>KL University</span>
          </div>
          <button onClick={onHomeClick} style={styles.homeButton}>home</button>
          <button onClick={onLogout} style={styles.logoutButton}>logout</button>
        </div>
      </header>

      <main style={styles.mainContent}>
        <div style={styles.topSection}>
          <h1 style={styles.pageTitle}>research / projects</h1>
          <div style={styles.searchBar}>
            <input
              type="text"
              placeholder="search for anything..."
              style={styles.searchInput}
            />
            <span role="img" aria-label="search" style={styles.searchIcon}>🔍</span>
          </div>
        </div>

        <div style={styles.projectsGrid}>
          <div style={styles.projectCard}>
            <div style={styles.cardHeader}>
              <h3 style={styles.cardTitle}>project alpha</h3>
              <span style={{ ...styles.statusTag, backgroundColor: '#007bff26', color: '#007bff' }}>
                in progress
              </span>
            </div>
            <p style={styles.cardDescription}>
              A project exploring advanced AI systems for student research automation.
            </p>
            <div style={styles.cardFooter}>
              <span style={styles.deadline}>deadline: 05 april 2025</span>
              <span style={styles.issues}>14 issues</span>
            </div>
          </div>

          <div style={styles.projectCard}>
            <div style={styles.cardHeader}>
              <h3 style={styles.cardTitle}>project beta</h3>
              <span style={{ ...styles.statusTag, backgroundColor: '#28a74526', color: '#28a745' }}>
                completed
              </span>
            </div>
            <p style={styles.cardDescription}>
              A study on generative AI models for personalized learning assistants.
            </p>
            <div style={styles.cardFooter}>
              <span style={styles.deadline}>deadline: 10 march 2025</span>
              <span style={styles.issues}>8 issues</span>
            </div>
          </div>

          <div style={styles.projectCard}>
            <div style={styles.cardHeader}>
              <h3 style={styles.cardTitle}>project gamma</h3>
              <span style={{ ...styles.statusTag, backgroundColor: '#dc354526', color: '#dc3545' }}>
                newly starting
              </span>
            </div>
            <p style={styles.cardDescription}>
              Research on optimizing data pipelines for machine learning efficiency.
            </p>
            <div style={styles.cardFooter}>
              <span style={styles.deadline}>deadline: 20 may 2025</span>
              <span style={styles.issues}>5 issues</span>
            </div>
          </div>
        </div>

        <button style={styles.newResearchButton} onClick={onNewResearchClick}>
          new research
        </button>
      </main>
    </div>
  );
};

export default ResearchProjects;
const styles = {
  page: { fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f9', minHeight: '100vh', display: 'flex', flexDirection: 'column' },
  header: { backgroundColor: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', borderBottom: '1px solid #ddd', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
  logoSection: { display: 'flex', alignItems: 'center', gap: '10px' },
  logoIcon: { fontSize: '1.6em' },
  logoText: { margin: 0, fontSize: '1.3em', fontWeight: 'bold', textTransform: 'lowercase' },
  profileSection: { display: 'flex', alignItems: 'center', gap: '15px' },
  notification: { fontSize: '1.3em', cursor: 'pointer' },
  profileInfo: { textAlign: 'right' },
  profileName: { fontWeight: 'bold', fontSize: '1em' },
  profileSubtitle: { display: 'block', fontSize: '0.85em', color: '#777' },
  homeButton: { backgroundColor: '#6c757d', color: '#fff', border: 'none', borderRadius: '5px', padding: '8px 15px', cursor: 'pointer', fontSize: '0.95em', transition: '0.3s' },
  logoutButton: { backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '5px', padding: '8px 15px', cursor: 'pointer', fontSize: '0.95em', transition: '0.3s' },
  mainContent: { flex: 1, padding: '40px 60px' },
  topSection: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  pageTitle: { fontSize: '2em', color: '#333', margin: 0, fontWeight: '600', textTransform: 'lowercase' },
  searchBar: { position: 'relative', width: '300px' },
  searchInput: { width: '100%', padding: '10px 15px', paddingRight: '40px', border: '1px solid #ccc', borderRadius: '20px', fontSize: '1em' },
  searchIcon: { position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' },
  projectsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px', marginBottom: '40px' },
  projectCard: { backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
  cardTitle: { margin: 0, fontSize: '1.4em', color: '#333', textTransform: 'lowercase' },
  statusTag: { padding: '6px 14px', borderRadius: '20px', fontSize: '0.85em', fontWeight: 'bold', textTransform: 'lowercase' },
  cardDescription: { color: '#555', fontSize: '0.95em', lineHeight: '1.5', marginBottom: '20px', flexGrow: 1 },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '15px', marginTop: '15px', fontSize: '0.9em', color: '#777' },
  deadline: { color: '#dc3545', fontWeight: 'bold' },
  issues: { backgroundColor: '#f8f9fa', padding: '5px 10px', borderRadius: '5px' },
  newResearchButton: { position: 'fixed', bottom: '30px', right: '30px', backgroundColor: '#e6e6fa', color: '#333', border: 'none', borderRadius: '8px', padding: '15px 25px', fontSize: '1.1em', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', transition: '0.3s' },
};

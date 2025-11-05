import React from "react";

const CreateProjectForm = ({ onBackToProjects, onLogout, onHomeClick }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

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

      <main style={styles.main}>
        <h2 onClick={onBackToProjects} style={styles.breadcrumb}>
          research / projects → create project
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <input placeholder="Research Title" style={styles.inputLarge} />
            <input placeholder="Research Type" style={styles.input} />
            <input type="date" style={styles.inputSmall} />
            <input type="date" style={styles.inputSmall} />
          </div>

          <textarea
            rows="4"
            placeholder="Enter research description..."
            style={styles.textarea}
          ></textarea>

          <div style={styles.bottomRow}>
            <div style={styles.roleBox}>
              <label style={styles.label}>Team Members</label>
              {["Yash", "Team lead", "Member"].map((member, i) => (
                <div key={i} style={styles.member}>
                  <input type="checkbox" defaultChecked={i === 0} />
                  <span>{member}</span>
                </div>
              ))}
            </div>

            <div style={styles.buttons}>
              <button type="button" style={styles.attachButton}>Add Attachment</button>
              <div style={styles.actionButtons}>
                <button type="submit" style={styles.createButton}>Create</button>
                <button type="button" style={styles.deleteButton}>Delete</button>
              </div>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateProjectForm;
const styles = {
  page: { fontFamily: "Arial, sans-serif", backgroundColor: "#f4f6f9", minHeight: "100vh" },
  header: { backgroundColor: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 30px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" },
  logoSection: { display: "flex", alignItems: "center", gap: 10 },
  logoIcon: { fontSize: "1.5em" },
  logoText: { margin: 0, textTransform: "lowercase" },
  profileSection: { display: "flex", alignItems: "center", gap: 15 },
  notification: { cursor: "pointer" },
  profileInfo: { textAlign: "right" },
  profileName: { fontWeight: "bold" },
  profileSubtitle: { fontSize: "0.85em", color: "#777" },
  homeButton: { background: "#6c757d", color: "#fff", border: "none", borderRadius: 5, padding: "8px 15px", cursor: "pointer" },
  logoutButton: { background: "#dc3545", color: "#fff", border: "none", borderRadius: 5, padding: "8px 15px", cursor: "pointer" },
  main: { padding: "40px 60px" },
  breadcrumb: { fontSize: "1.3em", color: "#7b68ee", cursor: "pointer", marginBottom: 20, textTransform: "lowercase" },
  form: { background: "#fff", borderRadius: 12, padding: 30, boxShadow: "0 4px 10px rgba(0,0,0,0.08)" },
  row: { display: "flex", gap: 15, marginBottom: 20 },
  inputLarge: { flex: 2, padding: 10, border: "1px solid #ccc", borderRadius: 6 },
  input: { flex: 1.5, padding: 10, border: "1px solid #ccc", borderRadius: 6 },
  inputSmall: { flex: 1, padding: 10, border: "1px solid #ccc", borderRadius: 6 },
  textarea: { width: "100%", padding: 10, border: "1px solid #ccc", borderRadius: 6, resize: "vertical", marginBottom: 20 },
  bottomRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 30 },
  roleBox: { flex: 1, border: "1px solid #ddd", borderRadius: 6, padding: 15, background: "#fafafa" },
  label: { fontWeight: "bold", marginBottom: 10, display: "block" },
  member: { display: "flex", alignItems: "center", gap: 10, padding: "5px 0" },
  buttons: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 15 },
  attachButton: { background: "#d9f7e5", color: "#28a745", border: "none", borderRadius: 5, padding: "10px 20px", cursor: "pointer" },
  actionButtons: { display: "flex", gap: 10 },
  createButton: { background: "#007bff", color: "#fff", border: "none", borderRadius: 5, padding: "10px 25px", cursor: "pointer" },
  deleteButton: { background: "#fff", color: "#dc3545", border: "1px solid #dc3545", borderRadius: 5, padding: "10px 25px", cursor: "pointer" },
};

import React, { useState, useEffect } from "react";
import Signin from "./Signin";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import ResearchProjects from "./ResearchProjects";
import CreateProjectForm from "./CreateProjectForm";
import Settings from "./Settings";
import Reminders from "./Reminders";
import Performance from "./Performance";
import WorkLogs from "./WorkLogs";

const App = () => {
  // ✅ Load login state and last page from localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  // ✅ Initialize page correctly
  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem("currentPage");

    // 🔹 Case 1: User is logged in
    if (isLoggedIn) {
      return savedPage && savedPage !== "signin" && savedPage !== "signup"
        ? savedPage
        : "dashboard";
    }

    // 🔹 Case 2: First-time or logged-out user
    return "signup"; // 👈 Start with Signup page
  });


  // ✅ Sync page with localStorage and browser history
  useEffect(() => {
    localStorage.setItem("currentPage", page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState({ page }, "", `#${page}`);
    }
  }, [page]);

  // ✅ Handle Back/Forward navigation
  useEffect(() => {
    const handlePopState = (event) => {
      const newPage = event.state?.page || "signin";
      setPage(newPage);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // ✅ Handle login/logout
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
    setPage("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentPage");
    setPage("signin");
  };

  // ✅ Ensure valid page on refresh or load
  useEffect(() => {
    if (isLoggedIn && (page === "signin" || page === "signup")) {
      setPage("dashboard");
    } else if (!isLoggedIn && !["signin", "signup"].includes(page)) {
      setPage("signin");
    }
  }, [isLoggedIn]);

  // 🔹 Navigation handlers
  const handleGoToProjects = () => setPage("projects");
  const handleGoToCreateProject = () => setPage("createproject");
  const handleGoToSettings = () => setPage("settings");
  const handleGoToReminders = () => setPage("reminders");
  const handleGoToPerformance = () => setPage("performance");
  const handleGoToWorkLogs = () => setPage("worklogs");
  const handleBackToDashboard = () => setPage("dashboard");
  const handleBackToProjects = () => setPage("projects");

  return (
    <>
      {page === "signin" && (
        <Signin
          onSwitchToSignup={() => setPage("signup")}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {page === "signup" && (
        <Signup onSwitchToSignin={() => setPage("signin")} />
      )}

      {page === "dashboard" && (
        <Dashboard
          onLogout={handleLogout}
          onProjectsClick={handleGoToProjects}
          onSettingsClick={handleGoToSettings}
          onRemindersClick={handleGoToReminders}
          onPerformanceClick={handleGoToPerformance}
          onWorkLogsClick={handleGoToWorkLogs}
        />
      )}

      {page === "projects" && (
        <ResearchProjects
          onHomeClick={handleBackToDashboard}
          onLogout={handleLogout}
          onNewResearchClick={handleGoToCreateProject}
        />
      )}

      {page === "createproject" && (
        <CreateProjectForm
          onHomeClick={handleBackToDashboard}
          onLogout={handleLogout}
          onBackToProjects={handleBackToProjects}
        />
      )}

      {page === "settings" && (
        <Settings onHomeClick={handleBackToDashboard} onLogout={handleLogout} />
      )}

      {page === "reminders" && (
        <Reminders onHomeClick={handleBackToDashboard} onLogout={handleLogout} />
      )}

      {page === "performance" && (
        <Performance
          onHomeClick={handleBackToDashboard}
          onLogout={handleLogout}
        />
      )}

      {page === "worklogs" && (
        <WorkLogs onHomeClick={handleBackToDashboard} onLogout={handleLogout} />
      )}
    </>
  );
};

export default App;

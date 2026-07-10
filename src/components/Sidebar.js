import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    window.location = "/";
  };

  return (
    <div className="sidebar">
      <div>
        <h1>TRIZ</h1>

        <div className="menu">
          <NavLink to="/dashboard" className="menu-item">
            📊 Dashboard
          </NavLink>

          {user?.role === "Team Leader" && (
            <NavLink to="/add-employee" className="menu-item">
              👤 Add Employee
            </NavLink>
          )}

          {user?.role === "Team Leader" && (
            <NavLink to="/edit-task" className="menu-item">
              ✏️ Edit Task
            </NavLink>)}

            {user?.role === "Team Leader" && (
            <NavLink to="/view-employees" className="menu-item">
  👥 View Employees
</NavLink>
          )}

          <div className="menu-item">
            📋 My Tasks
          </div>

          <div className="menu-item">
            🔔 Notifications
          </div>
        </div>
      </div>

      <button className="logout-btn" onClick={logout}>
        🚪 Logout
      </button>
    </div>
  );
}

export default Sidebar;
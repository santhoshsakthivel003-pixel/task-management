import React from "react";
import "../styles/Navbar.css";

function Navbar({
  user,
  openPopup,
  openEmployeePopup,
}) {
  return (
    <div className="navbar">
      <div>
        <h1>
          Welcome, {user.employeeName}!
        </h1>

        <p>
          {user.role} {" • "} {user.department}
        </p>
      </div>

      {user.role === "Team Leader" && (
        <div className="navbar-actions">
          

          <button
            className="create-btn"
            onClick={openPopup}
          >
            + Create Task
          </button>
        </div>
      )}
    </div>
  );
}

export default Navbar;
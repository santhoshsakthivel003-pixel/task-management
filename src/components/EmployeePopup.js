import React, { useState } from "react";
import "../styles/EmployeePopup.css";

function EmployeePopup({ close, onEmployeeCreated }) {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee");
  const [department, setDepartment] = useState("");

  const handleSubmit = () => {
    if (!employeeId || !employeeName || !password || !role || !department) {
      alert("Please fill all fields");
      return;
    }

    onEmployeeCreated({
      employeeId,
      employeeName,
      password,
      role,
      department,
    });
  };

  return (
    <div className="employee-popup-overlay">
      <div className="employee-popup-card">
        <div className="employee-popup-header">
          <h2>Add Employee</h2>

          <button className="employee-close-btn" onClick={close}>
            X
          </button>
        </div>

        <div className="employee-popup-body">
          <label>Employee ID</label>
          <input
            type="text"
            placeholder="Enter employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
          />

          <label>Employee Name</label>
          <input
            type="text"
            placeholder="Enter employee name"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label>Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Employee">Employee</option>
            <option value="Team Leader">Team Leader</option>
          </select>

          <label>Department</label>
          <input
            type="text"
            placeholder="Enter department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <div className="employee-popup-buttons">
            <button className="employee-save-btn" onClick={handleSubmit}>
              Save Employee
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeePopup;
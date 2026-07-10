import React, { useState } from "react";
import API from "../services/api";

import Sidebar from "../components/Sidebar";
import "../styles/AddEmployee.css";

function AddEmployee() {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee");
  const [department, setDepartment] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");

  const saveEmployee = async () => {
    if (
      !employeeId ||
      !employeeName ||
      !password ||
      !role ||
      !department ||
      !phoneNumber ||
      !email
    ) {
      alert("Please fill all fields");
      return;
    }

    await API.post("/employees", {
      employeeId,
      employeeName,
      password,
      role,
      department,
      phoneNumber,
      email,
    });

    alert("Employee added successfully");

    setEmployeeId("");
    setEmployeeName("");
    setPassword("");
    setRole("Employee");
    setDepartment("");
    setPhoneNumber("");
    setEmail("");
  };

  return (
    <div className="add-employee-page">
      <Sidebar />

      <div className="add-employee-content">
        <h1>Add Employee</h1>

        <div className="add-employee-card">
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
            <option value="Project Manager">Project Manager</option>
          </select>

          <label>Department</label>
          <input
            type="text"
            placeholder="Enter department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <label>Phone Number</label>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className="save-employee-btn" onClick={saveEmployee}>
            Save Employee
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddEmployee;
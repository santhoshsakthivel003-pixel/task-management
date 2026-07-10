import React, { useEffect, useState } from "react";
import API from "../services/api";

import Sidebar from "../components/Sidebar";
import "../styles/ViewEmployees.css";

function ViewEmployees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  return (
    <div className="view-employees-page">
      <Sidebar />

      <div className="view-employees-content">
        <h1>View Employees</h1>

        <div className="employees-table-card">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Role</th>
                <th>Department</th>
                <th>Phone Number</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee.employeeId}>
                  <td>{employee.employeeId}</td>
                  <td>{employee.employeeName}</td>
                  <td>{employee.role}</td>
                  <td>{employee.department}</td>
                  <td>{employee.phoneNumber}</td>
                  <td>{employee.email}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {employees.length === 0 && (
            <p className="empty-text">No employees found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewEmployees;
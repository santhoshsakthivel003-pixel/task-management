import React, { useEffect, useState } from "react";
import API from "../services/api";

import Sidebar from "../components/Sidebar";
import "../styles/EditTask.css";

function EditTask() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    loadTasks();
    loadEmployees();
  }, []);

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const loadEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  const selectTask = (task) => {
    setSelectedTask({ ...task });
  };

  const handleEmployeeChange = (employeeId) => {
    const employee = employees.find(
      (emp) => emp.employeeId === employeeId
    );

    setSelectedTask({
      ...selectedTask,
      employeeId: employee.employeeId,
      employeeName: employee.employeeName,
    });
  };

  const updateTask = async () => {
    await API.put(`/tasks/${selectedTask.id}`, selectedTask);

    alert("Task updated successfully");
    setSelectedTask(null);
    loadTasks();
  };

  return (
    <div className="edit-task-page">
      <Sidebar />

      <div className="edit-task-content">
        <h1>Edit Task</h1>

        <div className="edit-task-layout">
          <div className="edit-task-table-card">
            <h2>All Tasks</h2>

            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Project</th>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.employeeName}</td>
                    <td>{task.projectName}</td>
                    <td>{task.task}</td>
                    <td>{task.status}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => selectTask(task)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedTask && (
            <div className="edit-form-card">
              <h2>Edit Selected Task</h2>

              <label>Employee</label>
              <select
                value={selectedTask.employeeId}
                onChange={(e) => handleEmployeeChange(e.target.value)}
              >
                {employees
                  .filter((emp) => emp.role !== "Team Leader")
                  .map((emp) => (
                    <option key={emp.employeeId} value={emp.employeeId}>
                      {emp.employeeId} - {emp.employeeName}
                    </option>
                  ))}
              </select>

              <label>Project Name</label>
              <input
                type="text"
                value={selectedTask.projectName}
                onChange={(e) =>
                  setSelectedTask({
                    ...selectedTask,
                    projectName: e.target.value,
                  })
                }
              />

              <label>Task Name</label>
              <input
                type="text"
                value={selectedTask.task}
                onChange={(e) =>
                  setSelectedTask({
                    ...selectedTask,
                    task: e.target.value,
                  })
                }
              />

              <label>Days to Complete</label>
              <input
                type="number"
                value={selectedTask.daysToComplete}
                onChange={(e) =>
                  setSelectedTask({
                    ...selectedTask,
                    daysToComplete: e.target.value,
                  })
                }
              />

              <label>Status</label>
              <select
                value={selectedTask.status}
                onChange={(e) =>
                  setSelectedTask({
                    ...selectedTask,
                    status: e.target.value,
                  })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>

              <button className="save-edit-btn" onClick={updateTask}>
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EditTask;
import React, { useState } from "react";
import "../styles/TaskPopup.css";

function TaskPopup({
  close,
  onTaskCreated,
  employees,
}) {
  const [employeeId, setEmployeeId] =
    useState("");

  const [projectName, setProjectName] =
    useState("");

  const [task, setTask] = useState("");

  const [daysToComplete, setDaysToComplete] =
    useState("");

  const handleSubmit = () => {
    if (
      !employeeId ||
      !projectName ||
      !task ||
      !daysToComplete
    ) {
      alert("Please fill all fields");
      return;
    }

    const employee =
      employees.find(
        (e) =>
          e.employeeId === employeeId
      );

    const newTask = {
      employeeId,
      employeeName:
        employee.employeeName,
      projectName,
      task,
      daysToComplete,
      status: "Pending",
    };

    onTaskCreated(newTask);
  };

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header">
          <h2>
            ➕ Create New Task
          </h2>

          <button
            className="close-btn"
            onClick={close}
          >
            ❌
          </button>
        </div>

        <div className="popup-body">
          <label>
            Employee
          </label>

          <select
            value={employeeId}
            onChange={(e) =>
              setEmployeeId(
                e.target.value
              )
            }
          >
            <option value="">
              Select Employee...
            </option>

            {employees
              .filter(
                (e) =>
                  e.role !==
                  "Team Leader"
              )
              .map((emp) => (
                <option
                  key={
                    emp.employeeId
                  }
                  value={
                    emp.employeeId
                  }
                >
                  {emp.employeeId} -{" "}
                  {
                    emp.employeeName
                  }
                </option>
              ))}
          </select>

          <label>
            Project Name
          </label>

          <input
            type="text"
            placeholder="Enter project name"
            value={projectName}
            onChange={(e) =>
              setProjectName(
                e.target.value
              )
            }
          />

          <label>
            Task Name
          </label>

          <input
            type="text"
            placeholder="e.g. API Development"
            value={task}
            onChange={(e) =>
              setTask(
                e.target.value
              )
            }
          />

          <label>
            Days to Complete
          </label>

          <input
            type="number"
            placeholder="Enter number of days"
            value={
              daysToComplete
            }
            onChange={(e) =>
              setDaysToComplete(
                e.target.value
              )
            }
          />

          <div className="popup-buttons">
  <button
    className="save-btn"
    onClick={handleSubmit}
  >
    Submit
  </button>
</div>
        </div>
      </div>
    </div>
  );
}

export default TaskPopup;
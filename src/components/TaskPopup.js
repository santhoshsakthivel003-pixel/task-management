import { useState } from "react";
import "../styles/Popup.css";

function TaskPopup({
  close,
  onTaskCreated,
  employees,
}) {
  const [selectedEmployeeId,
    setSelectedEmployeeId] =
    useState("");

  const [projectName,
    setProjectName] =
    useState("");

  const [taskName,
    setTaskName] =
    useState("");

  const [daysToComplete,
    setDaysToComplete] =
    useState("");

  const [error,
    setError] =
    useState("");

  const projects = [
    "Project Alpha",
    "Project Beta",
    "Project Gamma",
    "Project Delta",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !selectedEmployeeId ||
      !projectName ||
      !taskName ||
      !daysToComplete
    ) {
      setError(
        "Please fill all fields"
      );
      return;
    }

    const employee =
      employees.find(
        (emp) =>
          emp.employeeId ===
          selectedEmployeeId
      );

    const newTask = {
      employeeId:
        selectedEmployeeId,
      employeeName:
        employee.employeeName,
      projectName:
        projectName,
      task:
        taskName,
      status:
        "Pending",
      daysToComplete:
        parseInt(
          daysToComplete
        ),
    };

    onTaskCreated(newTask);
  };

  return (
    <div
      className="popup-overlay"
      onClick={close}
    >
      <div
        className="popup-card"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <div
          className="popup-header"
        >
          <h3>
            ➕ Create New Task
          </h3>

          <button
            className="close-btn"
            onClick={close}
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={
            handleSubmit
          }
          className="popup-form"
        >
          {/* Employee */}
          <div
            className="form-group"
          >
            <label>
              Employee
            </label>

            <select
              value={
                selectedEmployeeId
              }
              onChange={(e) =>
                setSelectedEmployeeId(
                  e.target.value
                )
              }
              className="form-input"
            >
              <option value="">
                Select Employee
              </option>

              {employees.map(
                (emp) => (
                  <option
                    key={
                      emp.employeeId
                    }
                    value={
                      emp.employeeId
                    }
                  >
                    {
                      emp.employeeId
                    }
                    {" - "}
                    {
                      emp.employeeName
                    }
                  </option>
                )
              )}
            </select>
          </div>

          {/* Project */}
          <div
            className="form-group"
          >
            <label>
              Project
            </label>

            <select
              value={
                projectName
              }
              onChange={(e) =>
                setProjectName(
                  e.target.value
                )
              }
              className="form-input"
            >
              <option value="">
                Select Project
              </option>

              {projects.map(
                (
                  project
                ) => (
                  <option
                    key={
                      project
                    }
                    value={
                      project
                    }
                  >
                    {
                      project
                    }
                  </option>
                )
              )}
            </select>
          </div>

          {/* Task */}
          <div
            className="form-group"
          >
            <label>
              Task Name
            </label>

            <input
              type="text"
              placeholder="Enter Task"
              value={
                taskName
              }
              onChange={(e) =>
                setTaskName(
                  e.target.value
                )
              }
              className="form-input"
            />
          </div>

          {/* Days */}
          <div
            className="form-group"
          >
            <label>
              Days To Complete
            </label>

            <input
              type="number"
              min="1"
              placeholder="Days"
              value={
                daysToComplete
              }
              onChange={(e) =>
                setDaysToComplete(
                  e.target.value
                )
              }
              className="form-input"
            />
          </div>

          {error && (
            <div
              className="error-message"
            >
              {error}
            </div>
          )}

          <div
            className="form-buttons"
          >
            <button
              type="submit"
              className="submit-btn"
            >
              Create
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={close}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskPopup;
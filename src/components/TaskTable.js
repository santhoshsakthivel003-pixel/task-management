import React from "react";
import "../styles/TaskTable.css";

function TaskTable({
  tasks,
  user,
  completeTask,
  deleteTask,
}) {
  return (
    <div className="table-card">

      <h2>
        Team Tasks
      </h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Project</th>
            <th>Task</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {tasks.map(
            (task) => (
              <tr
                key={task.id}
              >
                <td>
                  {
                    task.employeeId
                  }
                </td>

                <td>
                  {
                    task.employeeName
                  }
                </td>

                <td>
                  {
                    task.projectName
                  }
                </td>

                <td>
                  {task.task}
                </td>

                <td>
                  <span
                    className={
                      task.status ===
                      "Completed"
                        ? "completed"
                        : "pending"
                    }
                  >
                    {task.status}
                  </span>
                </td>

                <td>
                  {task.status ===
                    "Pending" && (
                    <button className="complete-btn"
                      onClick={() =>
                        completeTask(
                          task.id
                        )
                      }
                    >
                      Complete
                    </button>
                  )}

                  {user.role ===
                    "Team Leader" && (
                    <button className="delete-btn"
                      onClick={() =>
                        deleteTask(
                          task.id
                        )
                      }
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            )
          )}

        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
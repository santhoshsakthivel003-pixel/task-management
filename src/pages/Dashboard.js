import React, {
  useEffect,
  useState,
} from "react";
import API from "../services/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import TaskTable from "../components/TaskTable";
import TaskPopup from "../components/TaskPopup";
import EmployeePopup from "../components/EmployeePopup";

import "../styles/Dashboard.css";

function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showEmployeePopup, setShowEmployeePopup] = useState(false);

  useEffect(() => {
    loadEmployees();
    loadTasks();
  }, []);

  const loadEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  const loadTasks = async () => {
    const res = await API.get("/tasks");

    if (user.role === "Team Leader") {
      setTasks(res.data);
    } else {
      setTasks(
        res.data.filter(
          (task) => task.employeeId === user.employeeId
        )
      );
    }
  };

  const handleTaskCreated = async (newTask) => {
    await API.post("/tasks", newTask);

    loadTasks();
    setShowPopup(false);
  };

  const handleEmployeeCreated = async (newEmployee) => {
    await API.post("/employees", newEmployee);

    loadEmployees();
    setShowEmployeePopup(false);
  };

  const completeTask = async (id) => {
    await API.put(`/tasks/${id}/complete`);
    loadTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    loadTasks();
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (t) => t.status === "Completed"
  ).length;
  const pendingTasks = tasks.filter(
    (t) => t.status === "Pending"
  ).length;

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Navbar
          user={user}
          openPopup={() => setShowPopup(true)}
          openEmployeePopup={() => setShowEmployeePopup(true)}
        />

        <div className="stats-row">
          <StatsCard
            title="Total Tasks"
            value={totalTasks}
            icon="📋"
          />

          <StatsCard
            title="Completed"
            value={completedTasks}
            icon="✅"
          />

          <StatsCard
            title="Pending"
            value={pendingTasks}
            icon="⏳"
          />
        </div>

        <TaskTable
          tasks={tasks}
          user={user}
          completeTask={completeTask}
          deleteTask={deleteTask}
        />
      </div>

      {showPopup && (
        <TaskPopup
          employees={employees}
          close={() => setShowPopup(false)}
          onTaskCreated={handleTaskCreated}
        />
      )}

      {showEmployeePopup && (
        <EmployeePopup
          close={() => setShowEmployeePopup(false)}
          onEmployeeCreated={handleEmployeeCreated}
        />
      )}
    </div>
  );
}

export default Dashboard;
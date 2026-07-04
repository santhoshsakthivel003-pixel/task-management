import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import TaskTable from '../components/TaskTable';
import TaskPopup from '../components/TaskPopup';
import api from '../services/api';
import { employees } from '../data/data';
import '../styles/Dashboard.css';

const Dashboard = ({ onLogout }) => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [tasks, setTasks] = useState([]);
    const [showPopup, setShowPopup] = useState(false);

    const fetchTasks = useCallback(async () => {
        try {
            const response = await api.get('/tasks');
            const data = user.role === 'Team Leader'
                ? response.data
                : response.data.filter(t => t.employeeId === user.employeeId);
            setTasks(data);
        } catch (err) {
            console.error('Error fetching tasks', err);
        }
    }, [user.role, user.employeeId]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'Completed').length,
        pending: tasks.filter(t => t.status === 'Pending').length
    };

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="main-content">
                <header className="dashboard-header">
                    <div>
                        <h1>Welcome, {user.employeeName}</h1>
                        <p>{user.role} • {user.department}</p>
                    </div>
                    <div className="header-actions">
                        {user.role === 'Team Leader' && (
                            <button className="create-btn" onClick={() => setShowPopup(true)}>+ Create Task</button>
                        )}
                        <button className="logout-btn" onClick={onLogout}>Logout</button>
                    </div>
                </header>

                <div className="stats-row">
                    <StatsCard title="Total Tasks" value={stats.total} />
                    <StatsCard title="Completed Tasks" value={stats.completed} />
                    <StatsCard title="Pending Tasks" value={stats.pending} />
                </div>

                <section className="task-section">
                    <h3>Team Tasks</h3>
                    <TaskTable tasks={tasks} refreshTasks={fetchTasks} userRole={user.role} />
                </section>
                
                {showPopup && (
                    <TaskPopup
                        close={() => setShowPopup(false)}
                        onTaskCreated={async (newTask) => {
                            try {
                                await api.post('/tasks', newTask);
                                fetchTasks();
                                setShowPopup(false);
                            } catch (err) {
                                console.error('Error creating task', err);
                            }
                        }}
                        employees={employees}
                    />
                )}
            </div>
        </div>
    );
};

export default Dashboard;
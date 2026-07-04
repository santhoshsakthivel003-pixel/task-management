import React from 'react';
import api from '../services/api';
import '../styles/TaskTable.css';

const TaskTable = ({ tasks, refreshTasks, userRole }) => {
    const handleComplete = async (id) => {
        await api.put(`/tasks/${id}/complete`);
        refreshTasks();
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this task?")) {
            await api.delete(`/tasks/${id}`);
            refreshTasks();
        }
    };

    return (
        <div className="table-container">
            <table className="task-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Employee</th>
                        <th>Project</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map(task => (
                        <tr key={task.id}>
                            <td>{task.id}</td>
                            <td>{task.employeeName}</td>
                            <td>{task.projectName}</td>
                            <td>{task.taskDescription}</td>
                            <td><span className={`badge ${task.status.toLowerCase()}`}>{task.status}</span></td>
                            <td>
                                {task.status === 'Pending' && (
                                    <button className="complete-btn" onClick={() => handleComplete(task.id)}>Complete</button>
                                )}
                                {userRole === 'Team Leader' && (
                                    <button className="delete-btn" onClick={() => handleDelete(task.id)}>Delete</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TaskTable;
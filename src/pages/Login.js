import React, { useState } from 'react';
import api from '../services/api';
import '../styles/Login.css';

const Login = ({ onLogin }) => {
    const [employeeId, setEmployeeId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!employeeId || !password) {
            setError("Please fill in all fields");
            return;
        }

        try {
            // Assuming your backend has a GET /employees/{id} or similar for validation
            const response = await api.get(`/employees/${employeeId}`);
            const user = response.data;

            if (user && user.password === password) {
                localStorage.setItem("user", JSON.stringify(user));
                onLogin(user);
            } else {
                setError("Invalid credentials");
            }
        } catch (err) {
            setError("User not found or server error");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="logo">TRIZ</h1>
                <h2>Task Management System</h2>
                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <input 
                            type="text" 
                            placeholder="Employee ID" 
                            value={employeeId} 
                            onChange={(e) => setEmployeeId(e.target.value)} 
                        />
                    </div>
                    <div className="input-group">
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                        />
                    </div>
                    <button type="submit" className="login-btn">Login</button>
                </form>
                {error && <p className="error-msg">{error}</p>}
            </div>
        </div>
    );
};

export default Login;
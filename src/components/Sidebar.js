import React from 'react';
import '../styles/Dashboard.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">TRIZ</div>
            <nav className="sidebar-nav">
                <a href="#">Dashboard</a>
                <a href="#">Tasks</a>
                <a href="#">Teams</a>
                <a href="#">Settings</a>
            </nav>
        </aside>
    );
};

export default Sidebar;

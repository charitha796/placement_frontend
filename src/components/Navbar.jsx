import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                Intern Tracker
            </Link>
            <div className="navbar-user">
                <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>
                    {user.name} ({user.role})
                </span>
                <button onClick={handleLogout} className="logout-btn" style={{ border: 'none', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [updatePasswordData, setUpdatePasswordData] = useState({ email: '', oldPassword: '', newPassword: '' });
    const [error, setError] = useState('');
    const [updateError, setUpdateError] = useState('');
    const [updateSuccess, setUpdateSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [showUpdatePassword, setShowUpdatePassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdatePasswordChange = (e) => {
        setUpdatePasswordData({ ...updatePasswordData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const response = await api.post('/auth/login', formData);
            const { token, role, name, userId } = response.data;
            login(token, { role, name, userId });

            // Redirect based on role
            if (role === 'ADMIN') navigate('/admin');
            else if (role === 'FACULTY') navigate('/faculty');
            else navigate('/student');

        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePasswordSubmit = async (e) => {
        e.preventDefault();
        setUpdateError('');
        setUpdateSuccess('');
        setLoading(true);
        try {
            const response = await api.post('/auth/update-password', updatePasswordData);
            setUpdateSuccess(response.data || 'Password updated successfully!');
            setTimeout(() => {
                setShowUpdatePassword(false);
                setUpdateSuccess('');
            }, 2000);
        } catch (err) {
            setUpdateError(err.response?.data || 'Failed to update password');
        } finally {
            setLoading(false);
        }
    };

    if (showUpdatePassword) {
        return (
            <div className="auth-container">
                <div className="auth-card">
                    <h1 className="auth-title">Update Password</h1>
                    <p className="auth-subtitle">Change your account password</p>

                    {updateError && (
                        <div style={{ color: 'var(--danger)', marginBottom: '1rem', padding: '0.75rem', background: '#fee2e2', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                            {updateError}
                        </div>
                    )}
                    {updateSuccess && (
                        <div style={{ color: 'var(--success)', marginBottom: '1rem', padding: '0.75rem', background: '#dcfce3', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                            {updateSuccess}
                        </div>
                    )}

                    <form onSubmit={handleUpdatePasswordSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input type="email" name="email" className="form-control" required onChange={handleUpdatePasswordChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Old Password</label>
                            <input type="password" name="oldPassword" className="form-control" required onChange={handleUpdatePasswordChange} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">New Password</label>
                            <input type="password" name="newPassword" className="form-control" required onChange={handleUpdatePasswordChange} />
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Updating...' : 'Update Password'}
                        </button>

                        <button 
                            type="button" 
                            className="btn btn-secondary" 
                            style={{ marginTop: '1rem' }} 
                            onClick={() => setShowUpdatePassword(false)}
                        >
                            Back to Login
                        </button>
                    </form>
                </div >
            </div >
        );
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">Welcome Back</h1>
                <p className="auth-subtitle">Login to your dashboard</p>

                {error && (
                    <div style={{ color: 'var(--danger)', marginBottom: '1rem', padding: '0.75rem', background: '#fee2e2', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" name="email" className="form-control" required onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input type="password" name="password" className="form-control" required onChange={handleChange} />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                        <button 
                            type="button" 
                            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', fontSize: '0.875rem' }} 
                            onClick={() => setShowUpdatePassword(true)}
                        >
                            Update Password
                        </button>
                    </div>

                    <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Register now</Link>
                    </p>
                </form>
            </div >
        </div >
    );
};

export default Login;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ApplicationList from '../components/ApplicationList';
import AddApplication from '../components/AddApplication';
import InterviewRoundsModal from '../components/InterviewRoundsModal';
import StudentProfileSection from '../components/StudentProfileSection';
import DocumentVault from '../components/DocumentVault';
import AnnouncementsList from '../components/AnnouncementsList';

const StudentDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editData, setEditData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showRoundsModal, setShowRoundsModal] = useState(false);
    const [selectedApplication, setSelectedApplication] = useState(null);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const response = await api.get('/student/applications');
            setApplications(response.data);
        } catch (err) {
            console.error('Failed to fetch applications');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (formData) => {
        try {
            if (editData) {
                await api.put(`/student/applications/${editData.id}`, formData);
            } else {
                await api.post('/student/applications', formData);
            }
            setShowModal(false);
            setEditData(null);
            fetchApplications();
        } catch (err) {
            console.error('Failed to save application:', err);
            const msg = err.response?.data?.error || err.message || 'Failed to save application';
            alert('Error: ' + msg);
        }
    };

    const handleEdit = (app) => {
        setEditData(app);
        setShowModal(true);
    };

    const handleManageRounds = (app) => {
        setSelectedApplication(app);
        setShowRoundsModal(true);
    };

    return (
        <div className="dashboard-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>My Applications</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage and track your placement progress</p>
                </div>
                <button
                    onClick={() => { setEditData(null); setShowModal(true); }}
                    className="btn btn-primary"
                    style={{ width: 'auto' }}
                >
                    + Add New Application
                </button>
            </div>

            {loading ? (
                <div>Loading applications...</div>
            ) : (
                <>
                    <AnnouncementsList />
                    <div className="card" style={{ 
                        marginBottom: '2rem', 
                        padding: '1.5rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>AI Interview Preparation</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>Practice your skills with our AI-powered mock interviewer.</p>
                        </div>
                        <Link to="/student/ai-interview" className="btn btn-primary" style={{ width: 'auto' }}>
                            Start Mock Interview
                        </Link>
                    </div>

                    <div className="card">
                        <ApplicationList
                            applications={applications}
                            onEdit={handleEdit}
                            onManageRounds={handleManageRounds}
                        />
                    </div>
                    <div style={{ marginTop: '2rem', display: 'grid', gap: '1.5rem' }}>
                        <StudentProfileSection />
                        <DocumentVault />
                    </div>
                </>
            )}

            {showModal && (
                <AddApplication
                    onSave={handleSave}
                    onCancel={() => { setShowModal(false); setEditData(null); }}
                    editData={editData}
                />
            )}
            {showRoundsModal && selectedApplication && (
                <InterviewRoundsModal
                    application={selectedApplication}
                    onClose={() => {
                        setShowRoundsModal(false);
                        setSelectedApplication(null);
                    }}
                />
            )}
        </div>
    );
};

export default StudentDashboard;

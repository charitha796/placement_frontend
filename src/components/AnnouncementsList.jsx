import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AnnouncementsList = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    const fetchAnnouncements = async () => {
        try {
            console.log('Fetching announcements...');
            const response = await api.get('/student/announcements');
            console.log('Announcements received:', response.data);
            setAnnouncements(response.data);
        } catch (err) {
            console.error('Failed to fetch announcements:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading announcements...</div>;

    if (announcements.length === 0) {
        return (
            <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Faculty Announcements</h2>
                <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No new announcements right now.</div>
            </div>
        );
    }

    return (
        <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Faculty Announcements</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {announcements.map(a => (
                    <div key={a.id} style={{ padding: '1rem', borderLeft: '4px solid var(--primary)', backgroundColor: '#f8fafc', borderRadius: '0.25rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>{a.title}</h3>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                {a.createdAt ? new Date(a.createdAt).toLocaleDateString() : 'No date'}
                            </span>
                        </div>
                        <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{a.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AnnouncementsList;

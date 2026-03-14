import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ApplicationList from '../components/ApplicationList';
import SearchBar from '../components/SearchBar';
import SectionFilter from '../components/SectionFilter';
import MentorNotesPanel from '../components/MentorNotesPanel';

const FacultyDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ totalStudents: 0, totalOffers: 0 });
    const [notesStudent, setNotesStudent] = useState(null);
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [bulkStatus, setBulkStatus] = useState('APPLIED');
    const [bulkSaving, setBulkSaving] = useState(false);
    const [statusFilter, setStatusFilter] = useState('');
    
    // Announcement state
    const [announcement, setAnnouncement] = useState({ title: '', content: '' });
    const [postingAnnouncement, setPostingAnnouncement] = useState(false);
    const [postSuccess, setPostSuccess] = useState('');

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async (params = {}) => {
        setLoading(true);
        try {
            let url = '/faculty/applications';
            if (params.name || params.rollNumber) {
                url = `/faculty/search?name=${params.name || ''}&rollNumber=${params.rollNumber || ''}`;
            } else if (params.status) {
                url = `/faculty/filter/status?status=${params.status}`;
            } else if (params.section) {
                url = `/faculty/filter?section=${params.section}`;
            }

            const response = await api.get(url);
            setApplications(response.data);

            // Basic summary for faculty
            if (!params.name && !params.section && !params.rollNumber) {
                const offers = response.data.filter(a => a.status === 'OFFERED').length;
                const uniqueStudents = new Set(response.data.map(a => a.studentId)).size;
                setStats({ totalStudents: uniqueStudents, totalOffers: offers });
            }
        } catch (err) {
            console.error('Failed to fetch applications');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (value) => {
        if (value.length > 2) {
            // Check if it looks like a roll number (example heuristic)
            const isRoll = /^\d/.test(value);
            fetchApplications(isRoll ? { rollNumber: value } : { name: value });
        } else if (value.length === 0) {
            fetchApplications();
        }
    };

    const handleFilter = (section) => {
        fetchApplications(section ? { section } : {});
    };

    const handleStatusFilterChange = (value) => {
        setStatusFilter(value);
        if (value) {
            fetchApplications({ status: value });
        } else {
            fetchApplications();
        }
    };
    
    const applyBulkStatus = async () => {
        if (selectedIds.size === 0) {
            alert('Select at least one application');
            return;
        }
        setBulkSaving(true);
        try {
            await api.put('/faculty/applications/bulk-status', {
                applicationIds: Array.from(selectedIds),
                status: bulkStatus,
            });
            setSelectedIds(new Set());
            fetchApplications();
        } catch (err) {
            alert('Failed to update status');
        } finally {
            setBulkSaving(false);
        }
    };

    const openNotes = (studentId, studentName) => {
        setNotesStudent({ studentId, studentName });
    };

    const handlePostAnnouncement = async (e) => {
        e.preventDefault();
        setPostingAnnouncement(true);
        setPostSuccess('');
        try {
            await api.post('/faculty/announcements', announcement);
            setPostSuccess('Announcement posted successfully!');
            setAnnouncement({ title: '', content: '' });
            setTimeout(() => setPostSuccess(''), 3000);
        } catch (err) {
            alert('Failed to post announcement');
        } finally {
            setPostingAnnouncement(false);
        }
    };

    return (
        <div className="dashboard-container">
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Faculty Dashboard</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Monitoring all internship & placement applications</p>

            <div className="stats-grid">
                <div className="stat-card" style={{ background: 'var(--primary)' }}>
                    <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Unique Students Applied</div>
                    <div style={{ fontSize: '1.875rem', fontWeight: 700 }}>{stats.totalStudents}</div>
                </div>
                <div className="stat-card" style={{ background: 'var(--success)' }}>
                    <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Total Offers Secured</div>
                    <div style={{ fontSize: '1.875rem', fontWeight: 700 }}>{stats.totalOffers}</div>
                </div>
            </div>

            <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Post Announcement</h2>
                {postSuccess && <div style={{ color: 'var(--success)', marginBottom: '1rem' }}>{postSuccess}</div>}
                <form onSubmit={handlePostAnnouncement} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Announcement Title (e.g., TCS Drive Tomorrow)"
                        className="form-control"
                        required
                        value={announcement.title}
                        onChange={e => setAnnouncement({ ...announcement, title: e.target.value })}
                        style={{ marginBottom: 0 }}
                    />
                    <textarea
                        placeholder="Detailed message..."
                        className="form-control"
                        rows="3"
                        required
                        value={announcement.content}
                        onChange={e => setAnnouncement({ ...announcement, content: e.target.value })}
                        style={{ marginBottom: 0, resize: 'vertical' }}
                    ></textarea>
                    <button type="submit" className="btn btn-primary" style={{ width: '200px' }} disabled={postingAnnouncement}>
                        {postingAnnouncement ? 'Posting...' : 'Post Announcement'}
                    </button>
                </form>
            </div>

            <div className="card">
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <SearchBar onSearch={handleSearch} />
                    <SectionFilter onFilter={handleFilter} />
                    <select
                        className="form-control"
                        value={statusFilter}
                        onChange={(e) => handleStatusFilterChange(e.target.value)}
                        style={{ width: 'auto', minWidth: '150px' }}
                    >
                        <option value="">All Statuses</option>
                        <option value="APPLIED">Applied</option>
                        <option value="SHORTLISTED">Shortlisted</option>
                        <option value="INTERVIEWED">Interviewed</option>
                        <option value="OFFERED">Offered</option>
                        <option value="REJECTED">Rejected</option>
                    </select>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <button
                            className="btn btn-primary"
                            onClick={applyBulkStatus}
                            disabled={bulkSaving}
                            style={{ width: 'auto' }}
                        >
                            {bulkSaving ? 'Updating...' : 'Apply to selected'}
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div>Loading data...</div>
                ) : (
                    <ApplicationList
                        applications={applications}
                        isFaculty={true}
                        onOpenNotes={openNotes}
                        enableBulk={true}
                        onBulkChange={setSelectedIds}
                    />
                )}
            </div>

            {notesStudent && (
                <MentorNotesPanel
                    studentId={notesStudent.studentId}
                    studentName={notesStudent.studentName}
                    onClose={() => setNotesStudent(null)}
                />
            )}
        </div>
    );
};

export default FacultyDashboard;

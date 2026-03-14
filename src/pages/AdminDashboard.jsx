import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SummaryCards from '../components/SummaryCards';
import ProgressChart from '../components/ProgressChart';
import StatusPieChart from '../components/StatusPieChart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
    const [overallStats, setOverallStats] = useState({ totalStudents: 0, totalApplications: 0, totalOffers: 0, inProgress: 0 });
    const [progressOverview, setProgressOverview] = useState({ notStarted: 0, started: 0, inProgress: 0, completed: 0 });
    const [sectionStats, setSectionStats] = useState([]);
    const [allApplications, setAllApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        setLoading(true);
        try {
            const [statsRes, progressRes, sectionsRes, appsRes] = await Promise.all([
                api.get('/admin/stats'),
                api.get('/admin/progress'),
                api.get('/admin/sections'),
                api.get('/faculty/applications') // Reusing faculty endpoint for status pie chart
            ]);

            setOverallStats(statsRes.data);
            setProgressOverview(progressRes.data);
            setSectionStats(sectionsRes.data);
            setAllApplications(appsRes.data);
        } catch (err) {
            console.error('Failed to fetch admin data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="dashboard-container">Loading analytics...</div>;

    return (
        <div className="dashboard-container">
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Admin Control Center</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Comprehensive monitoring and placement analytics</p>

            <SummaryCards stats={overallStats} />

            <div className="charts-grid" style={{ marginBottom: '2rem' }}>
                <ProgressChart data={progressOverview} />
                <StatusPieChart applications={allApplications} />
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Section-wise Performance</h3>
                    <button
                        className="btn btn-primary"
                        style={{ width: 'auto' }}
                        onClick={() => window.open('http://localhost:8081/api/admin/export/applications', '_blank')}
                    >
                        Export applications (CSV)
                    </button>
                </div>
                <div style={{ height: '400px' }}>
                    <ResponsiveContainer width="100%" height="80%">
                        <BarChart data={sectionStats}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="section" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="totalApplications" name="Applications" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="totalOffers" name="Offers" fill="#10b981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>Detailed Section Stats</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Section</th>
                                <th>Total Applications</th>
                                <th>Offers Secured</th>
                                <th>Completion Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sectionStats.map((section, idx) => (
                                <tr key={idx}>
                                    <td style={{ fontWeight: 600 }}>Section {section.section}</td>
                                    <td>{section.totalApplications}</td>
                                    <td>{section.totalOffers}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{ flex: 1, height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                                                <div style={{ height: '100%', width: `${section.completionRate}%`, background: 'var(--success)' }}></div>
                                            </div>
                                            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{section.completionRate.toFixed(1)}%</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;

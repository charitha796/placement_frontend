import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const StatusPieChart = ({ applications }) => {
    // Process application statuses
    const statusCounts = applications.reduce((acc, app) => {
        acc[app.status] = (acc[app.status] || 0) + 1;
        return acc;
    }, {});

    const COLORS = {
        'APPLIED': '#3b82f6',
        'SHORTLISTED': '#f59e0b',
        'INTERVIEWED': '#6366f1',
        'OFFERED': '#10b981',
        'REJECTED': '#ef4444'
    };

    const data = Object.keys(statusCounts).map(status => ({
        name: status,
        value: statusCounts[status]
    }));

    return (
        <div className="card" style={{ height: '400px' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>Application Status Breakdown</h3>
            <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#8884d8'} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default StatusPieChart;

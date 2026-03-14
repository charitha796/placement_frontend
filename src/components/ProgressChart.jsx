import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const ProgressChart = ({ data }) => {
    const chartData = [
        { name: 'Not Started', value: data.notStarted, color: '#94a3b8' },
        { name: 'Started', value: data.started, color: '#3b82f6' },
        { name: 'In Progress', value: data.inProgress, color: '#f59e0b' },
        { name: 'Completed', value: data.completed, color: '#10b981' }
    ];

    return (
        <div className="card" style={{ height: '400px' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>Placement Progress Overview</h3>
            <ResponsiveContainer width="100%" height="80%">
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ProgressChart;

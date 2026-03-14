import React from 'react';

const SummaryCards = ({ stats }) => {
    const cards = [
        { title: 'Total Students', value: stats.totalStudents, color: 'var(--primary)' },
        { title: 'Total Applications', value: stats.totalApplications, color: 'var(--info)' },
        { title: 'Total Offers', value: stats.totalOffers, color: 'var(--success)' },
        { title: 'In Progress', value: stats.inProgress, color: 'var(--warning)' },
    ];

    return (
        <div className="stats-grid">
            {cards.map((card, index) => (
                <div key={index} className="stat-card" style={{ background: card.color }}>
                    <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>{card.title}</div>
                    <div style={{ fontSize: '1.875rem', fontWeight: 700 }}>{card.value}</div>
                </div>
            ))}
        </div>
    );
};

export default SummaryCards;

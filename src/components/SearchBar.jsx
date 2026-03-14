import React from 'react';

const SearchBar = ({ onSearch }) => {
    return (
        <div style={{ position: 'relative', flex: 1 }}>
            <input
                type="text"
                className="form-control"
                placeholder="Search by student name or roll number..."
                onChange={(e) => onSearch(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
            />
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                🔍
            </span>
        </div>
    );
};

export default SearchBar;

import React, { useEffect, useState } from 'react';
import api from '../services/api';

const SectionFilter = ({ onFilter }) => {
    const [sections, setSections] = useState(['A', 'B', 'B1', 'B2', 'C', 'D']);

    useEffect(() => {
        const loadSections = async () => {
            try {
                const res = await api.get('/config/sections');
                if (Array.isArray(res.data) && res.data.length > 0) {
                    setSections(res.data);
                }
            } catch (err) {
                // Fallback to default list on error
                console.error('Failed to load sections config', err);
            }
        };
        loadSections();
    }, []);

    return (
        <select
            className="form-control"
            style={{ width: 'auto', minWidth: '120px' }}
            onChange={(e) => onFilter(e.target.value)}
        >
            <option value="">All Sections</option>
            {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
        </select>
    );
};

export default SectionFilter;

import React from 'react';

const ApplicationList = ({ applications, onEdit, onManageRounds, onOpenNotes, isFaculty = false, enableBulk = false, onBulkChange }) => {

    const getStatusBadge = (status) => {
        const className = `badge badge-${status.toLowerCase()}`;
        return <span className={className}>{status}</span>;
    };

    const handleCheckboxChange = (appId, checked) => {
        if (!onBulkChange) return;
        onBulkChange((prev) => {
            const next = new Set(prev);
            if (checked) {
                next.add(appId);
            } else {
                next.delete(appId);
            }
            return next;
        });
    };

    const handleSelectAll = (checked) => {
        if (!onBulkChange) return;
        if (!checked) {
            onBulkChange(new Set());
        } else {
            onBulkChange(new Set(applications.map((a) => a.id)));
        }
    };

    if (!applications || applications.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                No applications found.
            </div>
        );
    }

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        {enableBulk && <th>
                            <input
                                type="checkbox"
                                onChange={(e) => handleSelectAll(e.target.checked)}
                            />
                        </th>}
                        {isFaculty && <th>Student Name</th>}
                        {isFaculty && <th>Roll Number</th>}
                        {isFaculty && <th>Section</th>}
                        <th>Company</th>
                        <th>Role</th>
                        <th>Stipend</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Notes</th>
                        {isFaculty && <th>Actions</th>}
                        {!isFaculty && <th>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                            {applications.map((app) => (
                        <tr key={app.id}>
                            {enableBulk && (
                                <td>
                                    <input
                                        type="checkbox"
                                        onChange={(e) => handleCheckboxChange(app.id, e.target.checked)}
                                    />
                                </td>
                            )}
                            {isFaculty && <td style={{ fontWeight: 500 }}>{app.studentName}</td>}
                            {isFaculty && <td>{app.rollNumber}</td>}
                            {isFaculty && <td>{app.section}</td>}
                            <td style={{ fontWeight: 600 }}>{app.companyName}</td>
                            <td>{app.roleApplied}</td>
                            <td>{app.stipend}</td>
                            <td>{new Date(app.applicationDate).toLocaleDateString()}</td>
                            <td>{getStatusBadge(app.status)}</td>
                            <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={app.notes}>
                                {app.notes}
                            </td>
                            {isFaculty && (
                                <td>
                                    {onOpenNotes && (
                                        <button
                                            onClick={() => onOpenNotes(app.studentId, app.studentName)}
                                            className="btn"
                                            style={{
                                                background: '#eff6ff',
                                                color: '#1d4ed8',
                                                padding: '0.4rem 0.8rem',
                                                fontSize: '0.75rem',
                                                width: 'auto'
                                            }}
                                        >
                                            Mentor notes
                                        </button>
                                    )}
                                </td>
                            )}
                            {!isFaculty && (
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                        {onEdit && (
                                            <button
                                                onClick={() => onEdit(app)}
                                                className="btn btn-primary"
                                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', width: 'auto' }}
                                            >
                                                Edit
                                            </button>
                                        )}
                                        {onManageRounds && (
                                            <button
                                                onClick={() => onManageRounds(app)}
                                                className="btn"
                                                style={{
                                                    background: '#e2e8f0',
                                                    color: '#0f172a',
                                                    padding: '0.4rem 0.8rem',
                                                    fontSize: '0.75rem',
                                                    width: 'auto'
                                                }}
                                            >
                                                Rounds
                                            </button>
                                        )}
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ApplicationList;

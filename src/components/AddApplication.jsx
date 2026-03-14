import React, { useState, useEffect } from 'react';

const AddApplication = ({ onSave, onCancel, editData }) => {
    const [formData, setFormData] = useState({
        companyName: '',
        roleApplied: '',
        stipend: '',
        status: 'APPLIED',
        notes: ''
    });

    useEffect(() => {
        if (editData) {
            setFormData({
                companyName: editData.companyName || '',
                roleApplied: editData.roleApplied || '',
                stipend: editData.stipend || '',
                status: editData.status || 'APPLIED',
                notes: editData.notes || ''
            });
        }
    }, [editData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
            <div className="card" style={{ maxWidth: '500px', width: '90%', marginBottom: 0 }}>
                <h2 style={{ marginBottom: '1.5rem' }}>{editData ? 'Edit Application' : 'Add New Application'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input type="text" name="companyName" className="form-control" value={formData.companyName} required onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Role Applied For</label>
                        <input type="text" name="roleApplied" className="form-control" value={formData.roleApplied} required onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Stipend</label>
                        <input type="text" name="stipend" className="form-control" value={formData.stipend} placeholder="e.g. 25,000" onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Status</label>
                        <select name="status" className="form-control" value={formData.status} onChange={handleChange}>
                            <option value="APPLIED">Applied</option>
                            <option value="SHORTLISTED">Shortlisted</option>
                            <option value="INTERVIEWED">Interviewed</option>
                            <option value="OFFERED">Offered</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Notes</label>
                        <textarea name="notes" className="form-control" value={formData.notes} rows="3" onChange={handleChange}></textarea>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button type="button" onClick={onCancel} className="btn" style={{ background: '#f1f5f9', color: '#64748b' }}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{editData ? 'Update' : 'Save'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddApplication;

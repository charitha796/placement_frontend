import React, { useEffect, useState } from 'react';
import api from '../services/api';

const DocumentVault = () => {
  const [documents, setDocuments] = useState([]);
  const [type, setType] = useState('RESUME');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadDocs = async () => {
      try {
        const res = await api.get('/student/documents');
        setDocuments(res.data || []);
      } catch (err) {
        console.error('Failed to load documents', err);
      } finally {
        setLoading(false);
      }
    };
    loadDocs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please choose a file to upload');
      return;
    }
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);
      const res = await api.post('/student/documents/upload', formData, {
        headers: { 'Content-Type': undefined }
      });
      setDocuments((prev) => [...prev, res.data]);
      setFile(null);
    } catch (err) {
      console.error('Upload error:', err);
      const msg = err.response?.data?.error || err.message || 'Failed to add document';
      alert('Error: ' + msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this document?')) return;
    try {
      await api.delete(`/student/documents/${id}`);
      setDocuments((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      alert('Failed to remove document');
    }
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>Document Vault</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
        <div className="form-group">
          <label className="form-label">Type</label>
          <select
            className="form-control"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="RESUME">Resume</option>
            <option value="COVER_LETTER">Cover Letter</option>
            <option value="PORTFOLIO">Portfolio</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">File</label>
          <input
            type="file"
            className="form-control"
            onChange={(e) => setFile(e.target.files[0] || null)}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Adding...' : 'Add Document'}
          </button>
        </div>
      </form>

      {loading ? (
        <div>Loading documents...</div>
      ) : documents.length === 0 ? (
        <div style={{ color: 'var(--text-muted)' }}>No documents saved yet.</div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Link</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.title}</td>
                  <td>{doc.type}</td>
                  <td>
                    {doc.fileUrl && (
                      <a href={doc.fileUrl} target="_blank" rel="noreferrer">
                        Open
                      </a>
                    )}
                  </td>
                  <td>{doc.createdAt ? new Date(doc.createdAt).toLocaleString() : '-'}</td>
                  <td>
                    <button
                      className="btn"
                      style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                      onClick={() => handleDelete(doc.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DocumentVault;


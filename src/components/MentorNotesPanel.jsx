import React, { useEffect, useState } from 'react';
import api from '../services/api';

const MentorNotesPanel = ({ studentId, studentName, onClose }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newNote, setNewNote] = useState({ note: '', priority: 'MEDIUM' });

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const res = await api.get(`/faculty/notes?studentId=${studentId}`);
        setNotes(res.data || []);
      } catch (err) {
        console.error('Failed to load notes', err);
      } finally {
        setLoading(false);
      }
    };
    loadNotes();
  }, [studentId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewNote((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNote.note.trim()) return;
    setSaving(true);
    try {
      const res = await api.post('/faculty/notes', {
        studentId,
        note: newNote.note,
        priority: newNote.priority,
      });
      setNotes((prev) => [res.data, ...prev]);
      setNewNote({ note: '', priority: 'MEDIUM' });
    } catch (err) {
      alert('Failed to add note');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.45)', display: 'flex', justifyContent: 'flex-end', zIndex: 1000 }}>
      <div className="card" style={{ width: '400px', maxWidth: '100%', height: '100%', borderRadius: 0, boxShadow: '0 10px 25px rgba(15,23,42,0.3)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.125rem' }}>Mentor Notes</h2>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem' }}>{studentName}</p>
          </div>
          <button onClick={onClose} className="btn" style={{ background: '#e2e8f0', color: '#0f172a' }}>
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select
              name="priority"
              className="form-control"
              value={newNote.priority}
              onChange={handleChange}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Note</label>
            <textarea
              name="note"
              className="form-control"
              rows="3"
              value={newNote.note}
              onChange={handleChange}
              placeholder="e.g. Needs help with interview prep"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Adding...' : 'Add Note'}
            </button>
          </div>
        </form>

        <div style={{ flex: 1, overflowY: 'auto', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
          {loading ? (
            <div>Loading notes...</div>
          ) : notes.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No notes yet.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {notes.map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    background:
                      n.priority === 'HIGH'
                        ? '#fee2e2'
                        : n.priority === 'MEDIUM'
                        ? '#eff6ff'
                        : '#f1f5f9',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color:
                          n.priority === 'HIGH'
                            ? '#b91c1c'
                            : n.priority === 'MEDIUM'
                            ? '#1d4ed8'
                            : '#64748b',
                      }}
                    >
                      {n.priority || 'MEDIUM'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      {n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.875rem', whiteSpace: 'pre-wrap' }}>{n.note}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MentorNotesPanel;


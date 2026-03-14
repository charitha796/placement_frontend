import React, { useEffect, useState } from 'react';
import api from '../services/api';

const emptyRound = {
  id: null,
  roundType: '',
  date: '',
  feedback: '',
  result: '',
};

const InterviewRoundsModal = ({ application, onClose }) => {
  const [rounds, setRounds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingRound, setEditingRound] = useState(emptyRound);

  useEffect(() => {
    const fetchRounds = async () => {
      try {
        const res = await api.get(`/student/applications/${application.id}/rounds`);
        setRounds(res.data || []);
      } catch (err) {
        console.error('Failed to fetch interview rounds', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRounds();
  }, [application.id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingRound((prev) => ({ ...prev, [name]: value }));
  };

  const startNewRound = () => {
    setEditingRound(emptyRound);
  };

  const startEditRound = (round) => {
    setEditingRound({
      id: round.id,
      roundType: round.roundType || '',
      date: round.date || '',
      feedback: round.feedback || '',
      result: round.result || '',
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingRound.id) {
        const res = await api.put(`/student/rounds/${editingRound.id}`, editingRound);
        setRounds((prev) => prev.map((r) => (r.id === res.data.id ? res.data : r)));
      } else {
        const res = await api.post(`/student/applications/${application.id}/rounds`, editingRound);
        setRounds((prev) => [...prev, res.data]);
      }
      setEditingRound(emptyRound);
    } catch (err) {
      alert('Failed to save interview round');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this interview round?')) return;
    try {
      await api.delete(`/student/rounds/${id}`);
      setRounds((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      alert('Failed to delete interview round');
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div className="card" style={{ maxWidth: '800px', width: '95%', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>Interview Rounds - {application.companyName}</h2>
          <button onClick={onClose} className="btn" style={{ background: '#e2e8f0', color: '#0f172a' }}>
            Close
          </button>
        </div>

        {loading ? (
          <div>Loading interview rounds...</div>
        ) : (
          <>
            <div className="table-container" style={{ marginBottom: '1.5rem' }}>
              {rounds.length === 0 ? (
                <div style={{ padding: '1rem', color: 'var(--text-muted)' }}>No rounds added yet.</div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Date</th>
                      <th>Result</th>
                      <th>Feedback</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rounds.map((round) => (
                      <tr key={round.id}>
                        <td>{round.roundType}</td>
                        <td>{round.date}</td>
                        <td>{round.result}</td>
                        <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={round.feedback}>
                          {round.feedback}
                        </td>
                        <td>
                          <button
                            className="btn btn-primary"
                            style={{ marginRight: '0.5rem', padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                            onClick={() => startEditRound(round)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn"
                            style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                            onClick={() => handleDelete(round.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
              <h3 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>
                {editingRound.id ? 'Edit Round' : 'Add New Round'}
              </h3>
              <form onSubmit={handleSave}>
                <div className="form-group">
                  <label className="form-label">Round Type</label>
                  <input
                    type="text"
                    name="roundType"
                    className="form-control"
                    value={editingRound.roundType}
                    onChange={handleChange}
                    placeholder="e.g. HR, Technical, Online Test"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    name="date"
                    className="form-control"
                    value={editingRound.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Result</label>
                  <input
                    type="text"
                    name="result"
                    className="form-control"
                    value={editingRound.result}
                    onChange={handleChange}
                    placeholder="e.g. PASSED, FAILED, PENDING"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Feedback / Notes</label>
                  <textarea
                    name="feedback"
                    className="form-control"
                    rows="3"
                    value={editingRound.feedback}
                    onChange={handleChange}
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                  <button type="button" className="btn" style={{ background: '#f1f5f9', color: '#64748b' }} onClick={startNewRound}>
                    Clear
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : editingRound.id ? 'Update Round' : 'Add Round'}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InterviewRoundsModal;


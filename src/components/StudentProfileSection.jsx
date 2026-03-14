import React, { useEffect, useState } from 'react';
import api from '../services/api';

const StudentProfileSection = () => {
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get('/student/profile');
        setProfile(res.data);
      } catch (err) {
        console.error('Failed to load profile', err);
      }
    };
    loadProfile();
  }, []);

  if (!profile) {
    return (
      <div className="card">
        <div>Loading profile...</div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put('/student/profile', profile);
      setProfile(res.data);
    } catch (err) {
      alert('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>My Profile</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Headline</label>
          <input
            type="text"
            name="headline"
            className="form-control"
            value={profile.headline || ''}
            onChange={handleChange}
            placeholder="e.g. Final-year CSE student interested in backend development"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Skills</label>
          <textarea
            name="skills"
            className="form-control"
            rows="3"
            value={profile.skills || ''}
            onChange={handleChange}
            placeholder="e.g. Java, Spring Boot, React, SQL"
          />
        </div>
        <div className="form-group">
          <label className="form-label">About</label>
          <textarea
            name="about"
            className="form-control"
            rows="3"
            value={profile.about || ''}
            onChange={handleChange}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">GitHub URL</label>
            <input
              type="url"
              name="githubUrl"
              className="form-control"
              value={profile.githubUrl || ''}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">LinkedIn URL</label>
            <input
              type="url"
              name="linkedinUrl"
              className="form-control"
              value={profile.linkedinUrl || ''}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Portfolio URL</label>
          <input
            type="url"
            name="portfolioUrl"
            className="form-control"
            value={profile.portfolioUrl || ''}
            onChange={handleChange}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentProfileSection;


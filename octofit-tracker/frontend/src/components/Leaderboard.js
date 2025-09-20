
import React, { useEffect, useState } from 'react';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const codespace = process.env.REACT_APP_CODESPACE_NAME;
  const endpoint = codespace
    ? `https://${codespace}-8000.app.github.dev/api/leaderboard/`
    : '/api/leaderboard/';

  useEffect(() => {
    fetch(endpoint)
      .then(res => res.json())
      .then(data => {
        const results = data.results || data;
        setLeaderboard(results);
        console.log('Leaderboard endpoint:', endpoint);
        console.log('Fetched leaderboard:', results);
      });
  }, [endpoint]);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ user_email: '', points: '' });
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setError('');
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to add leaderboard entry');
        return res.json();
      })
      .then(newEntry => {
        setLeaderboard([...leaderboard, newEntry]);
        setShowModal(false);
        setForm({ user_email: '', points: '' });
      })
      .catch(err => setError('Error: ' + err.message));
  };

  const handleDelete = id => {
    if (!window.confirm('Are you sure you want to delete this entry?')) return;
    fetch(`${endpoint}${id}/`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete entry');
        setLeaderboard(leaderboard.filter(e => e.id !== id));
      })
      .catch(err => setError('Error: ' + err.message));
  };

  return (
    <div className="my-4">
      <h2 className="mb-4 display-6 text-primary fw-bold">Leaderboard</h2>
      <div className="card shadow-sm mb-4">
        <div className="card-body p-0">
          <table className="table table-striped table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col">User Email</th>
                <th scope="col">Points</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, idx) => (
                <tr key={idx}>
                  <td>{entry.user_email}</td>
                  <td>{entry.points}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(entry.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <button className="btn btn-success" onClick={() => setShowModal(true)}>
        Add Entry
      </button>

      {/* Modal */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.3)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Leaderboard Entry</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {error && <div className="alert alert-danger">{error}</div>}
                  <div className="mb-3">
                    <label className="form-label">User Email</label>
                    <input type="email" className="form-control" name="user_email" value={form.user_email} onChange={handleChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Points</label>
                    <input type="number" className="form-control" name="points" value={form.points} onChange={handleChange} required />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Add
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;

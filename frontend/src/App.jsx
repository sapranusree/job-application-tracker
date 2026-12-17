import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/applications';

const EMPTY_FORM = {
  company: '',
  role: '',
  status: 'Applied',
  location: 'Remote',
  jobLink: '',
  notes: '',
};

const STATUS_OPTIONS = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [applications, setApplications] = useState([]);
  const [allApps, setAllApps] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();

      const [filteredRes, allRes] = await Promise.all([
        axios.get(API_URL, { params }),
        axios.get(API_URL),
      ]);

      setApplications(filteredRes.data);
      setAllApps(allRes.data);
    } catch (err) {
      console.error('Failed to fetch applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [statusFilter, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, form);
      } else {
        await axios.post(API_URL, form);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      fetchApplications();
    } catch (err) {
      alert('Could not save application. Make sure the backend is running.');
      console.error(err);
    }
  };

  const handleQuickStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`${API_URL}/${id}`, { status: newStatus });
      fetchApplications();
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleEdit = (app) => {
    setEditingId(app._id);
    setForm({
      company: app.company || '',
      role: app.role || '',
      status: app.status || 'Applied',
      location: app.location || 'Remote',
      jobLink: app.jobLink || '',
      notes: app.notes || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchApplications();
    } catch (err) {
      console.error('Failed to delete application:', err);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleExportCSV = () => {
    if (allApps.length === 0) return;

    const headers = ['Company', 'Role', 'Status', 'Location', 'Date Applied', 'Job Link', 'Notes'];
    const rows = allApps.map((app) => [
      app.company,
      app.role,
      app.status,
      app.location || 'Remote',
      app.dateApplied ? new Date(app.dateApplied).toLocaleDateString() : '',
      app.jobLink || '',
      (app.notes || '').replace(/"/g, '""'),
    ]);

    const csvContent =
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${cell}"`).join(','))
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'job-applications.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const counts = {
    All: allApps.length,
    Applied: allApps.filter((a) => a.status === 'Applied').length,
    Interview: allApps.filter((a) => a.status === 'Interview').length,
    Offer: allApps.filter((a) => a.status === 'Offer').length,
    Rejected: allApps.filter((a) => a.status === 'Rejected').length,
  };

  const responseCount = counts.Interview + counts.Offer + counts.Rejected;
  const responseRate = counts.All > 0 ? Math.round((responseCount / counts.All) * 100) : 0;
  const interviewRate = counts.All > 0 ? Math.round(((counts.Interview + counts.Offer) / counts.All) * 100) : 0;

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Job Application Tracker</h1>
          <p>Track every internship and job application in one place.</p>
        </div>
        <button className="btn btn-export" onClick={handleExportCSV} disabled={allApps.length === 0}>
          Export CSV
        </button>
      </header>

      {/* Summary Stats Bar */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Applications</span>
          <strong className="stat-value">{counts.All}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Response Rate</span>
          <strong className="stat-value">{responseRate}%</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Interview Rate</span>
          <strong className="stat-value">{interviewRate}%</strong>
        </div>
        <div className="stat-card offer-card">
          <span className="stat-label">Offers</span>
          <strong className="stat-value">{counts.Offer}</strong>
        </div>
      </div>

      {/* Form */}
      <form className="card form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>
        <div className="grid">
          <input
            type="text"
            placeholder="Company *"
            required
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
          <input
            type="text"
            placeholder="Role *"
            required
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Location (e.g. Remote)"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
          <input
            type="url"
            placeholder="Job Link (optional)"
            value={form.jobLink}
            onChange={(e) => setForm({ ...form, jobLink: e.target.value })}
          />
          <input
            type="text"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Save Changes' : 'Add Application'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Filters & Search */}
      <div className="toolbar">
        <div className="filters">
          {['All', ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              className={`chip ${statusFilter === status ? 'active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status} ({counts[status]})
            </button>
          ))}
        </div>
        <input
          type="text"
          className="search"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Applications List */}
      <div className="list">
        {loading ? (
          <p className="empty">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="empty">No applications match your filter. Add one above!</p>
        ) : (
          applications.map((app) => (
            <div key={app._id} className="card item">
              <div className="item-main">
                <div className="item-top">
                  <h3>{app.company}</h3>
                  <select
                    className={`status-select ${app.status.toLowerCase()}`}
                    value={app.status}
                    onChange={(e) => handleQuickStatusChange(app._id, e.target.value)}
                    title="Change status"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <p className="role">
                  {app.role} • {app.location || 'Remote'} • Applied {formatDate(app.dateApplied || app.createdAt)}
                </p>
                {app.notes && <p className="notes">{app.notes}</p>}
                {app.jobLink && (
                  <a href={app.jobLink} target="_blank" rel="noreferrer" className="link">
                    View Job Posting ↗
                  </a>
                )}
              </div>
              <div className="item-actions">
                <button className="btn btn-secondary" onClick={() => handleEdit(app)}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(app._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

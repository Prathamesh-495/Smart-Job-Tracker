import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Briefcase, Building2, FileText, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

const STATUSES = ['SAVED', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED'];

const defaultForm = {
  companyName: '',
  jobTitle: '',
  jobDescription: '',
  status: 'APPLIED',
};

export default function JobModal({ initialData, onClose, onSave, title }) {
  const [form, setForm] = useState(initialData || defaultForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.companyName.trim() || !form.jobTitle.trim()) return;
    setLoading(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        className="modal"
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {/* Glow accent */}
        <div style={{
          position: 'absolute', top: -60, right: -60,
          width: 200, height: 200,
          background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="modal-header">
          <div>
            <h2 className="modal-title">{title}</h2>
            <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
              Fill in the job application details below
            </p>
          </div>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-fields">
            <div className="form-row">
              <div className="form-group">
                <label className="input-label">
                  <Building2 size={10} style={{ display: 'inline', marginRight: 5 }} />
                  Company Name *
                </label>
                <input
                  className="input"
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                  required
                />
              </div>
              <div className="form-group">
                <label className="input-label">
                  <Briefcase size={10} style={{ display: 'inline', marginRight: 5 }} />
                  Job Title *
                </label>
                <input
                  className="input"
                  name="jobTitle"
                  value={form.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="input-label">
                <Tag size={10} style={{ display: 'inline', marginRight: 5 }} />
                Status
              </label>
              <select
                className="input"
                name="status"
                value={form.status}
                onChange={handleChange}
                style={{ appearance: 'none', cursor: 'pointer' }}
              >
                {STATUSES.map(s => (
                  <option key={s} value={s} style={{ background: '#0f0f2e' }}>
                    {s.charAt(0) + s.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="input-label">
                <FileText size={10} style={{ display: 'inline', marginRight: 5 }} />
                Job Description
              </label>
              <textarea
                className="input"
                name="jobDescription"
                value={form.jobDescription}
                onChange={handleChange}
                placeholder="Paste the job description here... AI will analyze it!"
                rows={6}
                style={{ resize: 'vertical', minHeight: 120 }}
              />
              <p style={{ fontSize: 11, color: '#475569', marginTop: 6 }}>
                💡 Adding a job description enables AI-powered analysis via Groq
              </p>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? (
                <>
                  <span style={{
                    width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white', borderRadius: '50%',
                    display: 'inline-block', animation: 'spin 0.7s linear infinite',
                  }} />
                  Saving...
                </>
              ) : title.includes('Add') ? '+ Add Job' : 'Save Changes'}
            </button>
          </div>
        </form>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </motion.div>
    </motion.div>
  );
}

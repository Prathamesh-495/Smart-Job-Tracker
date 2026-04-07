import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, RefreshCw, Briefcase, Zap, Search } from 'lucide-react';
import toast from 'react-hot-toast';

import { getAllJobs, getJobsByStatus, createJob, updateJob, deleteJob } from '../api/jobsApi';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import AIAnalysisPanel from '../components/AIAnalysisPanel';
import EmptyState from '../components/EmptyState';

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [aiJob, setAiJob] = useState(null);
  const [activeNav, setActiveNav] = useState('Dashboard');

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAllJobs();
      setAllJobs(res.data);
      setJobs(res.data);
    } catch {
      toast.error('Could not connect to server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  useEffect(() => {
    const applyFilter = async () => {
      let filtered = allJobs;
      if (activeNav === 'AI Insights') {
        filtered = allJobs.filter(j => j.aiAnalysis);
      }
      if (filter !== 'ALL') {
        filtered = filtered.filter(j => j.status?.toUpperCase() === filter);
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(j =>
          j.companyName?.toLowerCase().includes(q) ||
          j.jobTitle?.toLowerCase().includes(q)
        );
      }
      setJobs(filtered);
    };
    applyFilter();
  }, [filter, searchQuery, allJobs, activeNav]);

  const handleCreate = async (form) => {
    const res = await createJob(form);
    setAllJobs(prev => [res.data, ...prev]);
    toast.success('Job application added!');
  };

  const handleUpdate = async (form) => {
    const res = await updateJob(editingJob.id, form);
    setAllJobs(prev => prev.map(j => j.id === editingJob.id ? res.data : j));
    toast.success('Job updated!');
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this application?')) return;
    await deleteJob(id);
    setAllJobs(prev => prev.filter(j => j.id !== id));
    toast.success('Deleted');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, flexShrink: 0,
        background: 'rgba(10,10,30,0.8)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        padding: '28px 20px',
        display: 'flex', flexDirection: 'column',
        position: 'sticky', top: 0, height: '100vh',
      }}>
        {/* Brand */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(124,58,237,0.4)',
            }}>
              <Briefcase size={18} color="white" />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#f1f5f9' }}>JobTracker</div>
              <div style={{ fontSize: 10, color: '#475569', fontWeight: 500, letterSpacing: '0.05em' }}>SMART</div>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1 }}>
          {[
            { icon: <Briefcase size={16} />, label: 'Dashboard' },
            { icon: <Zap size={16} />, label: 'AI Insights' },
          ].map(item => {
            const active = activeNav === item.label;
            return (
            <div
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 10, marginBottom: 4,
                background: active ? 'rgba(124,58,237,0.15)' : 'transparent',
                border: active ? '1px solid rgba(124,58,237,0.25)' : '1px solid transparent',
                color: active ? '#a78bfa' : '#475569',
                fontSize: 14, fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {item.icon}
              {item.label}
            </div>
          )})}
        </nav>

        {/* Footer */}
        <div style={{
          padding: '14px', borderRadius: 12,
          background: 'rgba(124,58,237,0.08)',
          border: '1px solid rgba(124,58,237,0.15)',
        }}>
          <div style={{ fontSize: 11, color: '#7c3aed', fontWeight: 600, marginBottom: 4 }}>
            🤖 AI-Powered
          </div>
          <div style={{ fontSize: 11, color: '#475569', lineHeight: 1.5 }}>
            Add job descriptions to get Groq LLaMA analysis
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: '36px 40px', minWidth: 0 }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-start',
          justifyContent: 'space-between', marginBottom: 36, gap: 16,
        }}>
          <div>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: '#f1f5f9', lineHeight: 1.2, marginBottom: 8 }}>
              Job Applications
            </h1>
            <p style={{ fontSize: 14, color: '#475569' }}>
              Track and manage your job hunt — {allJobs.length} application{allJobs.length !== 1 ? 's' : ''} logged
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
            <button
              className="btn btn-ghost"
              onClick={fetchAll}
              title="Refresh"
              style={{ padding: '10px 14px' }}
            >
              <RefreshCw size={15} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
            </button>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <Plus size={16} />
              Add Application
            </button>
          </div>
        </div>

        {/* Stats */}
        <StatsBar jobs={allJobs} />

        {/* Search + Filter */}
        <div style={{ marginBottom: 20, position: 'relative' }}>
          <Search size={15} style={{
            position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
            color: '#475569', pointerEvents: 'none',
          }} />
          <input
            className="input"
            placeholder="Search by company or title..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ paddingLeft: 38, marginBottom: 0 }}
          />
        </div>
        <FilterBar activeFilter={filter} onChange={setFilter} />

        {/* Jobs grid */}
        {loading ? (
          <LoadingGrid />
        ) : jobs.length === 0 ? (
          <EmptyState filter={activeNav === 'AI Insights' && filter === 'ALL' ? 'AI_INSIGHTS' : filter} />
        ) : (
          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 18,
            }}
          >
            <AnimatePresence mode="popLayout">
              {jobs.map((job, i) => (
                <JobCard
                  key={job.id}
                  job={job}
                  index={i}
                  onEdit={setEditingJob}
                  onDelete={handleDelete}
                  onViewAI={setAiJob}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {showAddModal && (
          <JobModal
            key="add"
            title="Add New Application"
            onClose={() => setShowAddModal(false)}
            onSave={handleCreate}
          />
        )}
        {editingJob && (
          <JobModal
            key="edit"
            title="Edit Application"
            initialData={editingJob}
            onClose={() => setEditingJob(null)}
            onSave={handleUpdate}
          />
        )}
      </AnimatePresence>

      {/* AI Drawer */}
      <AIAnalysisPanel job={aiJob} onClose={() => setAiJob(null)} />

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function LoadingGrid() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: 18,
    }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
          style={{
            height: 180, borderRadius: 16,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        />
      ))}
    </div>
  );
}

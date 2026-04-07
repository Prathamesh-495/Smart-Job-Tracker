const FILTERS = ['ALL', 'SAVED', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED'];

const FILTER_COLORS = {
  ALL: { active: '#7c3aed', bg: 'rgba(124,58,237,0.15)', border: 'rgba(124,58,237,0.35)' },
  APPLIED: { active: '#3b82f6', bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.35)' },
  INTERVIEW: { active: '#f59e0b', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.35)' },
  OFFER: { active: '#10b981', bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.35)' },
  REJECTED: { active: '#ef4444', bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.35)' },
  SAVED: { active: '#8b5cf6', bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.35)' },
};

export default function FilterBar({ activeFilter, onChange }) {
  return (
    <div style={{
      display: 'flex',
      gap: 8,
      marginBottom: 24,
      flexWrap: 'wrap',
    }}>
      {FILTERS.map(f => {
        const isActive = activeFilter === f;
        const cfg = FILTER_COLORS[f];
        return (
          <button
            key={f}
            onClick={() => onChange(f)}
            style={{
              padding: '7px 18px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 600,
              fontFamily: 'Inter, sans-serif',
              cursor: 'pointer',
              border: `1px solid ${isActive ? cfg.border : 'rgba(255,255,255,0.08)'}`,
              background: isActive ? cfg.bg : 'rgba(255,255,255,0.03)',
              color: isActive ? cfg.active : '#64748b',
              transition: 'all 0.2s ease',
              letterSpacing: '0.02em',
            }}
          >
            {f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        );
      })}
    </div>
  );
}

import { motion } from 'framer-motion';

const STATS = [
  { key: 'total', label: 'Total Applications', color: '#7c3aed', bg: 'rgba(124,58,237,0.12)', border: 'rgba(124,58,237,0.2)' },
  { key: 'APPLIED', label: 'Applied', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.2)' },
  { key: 'INTERVIEW', label: 'Interviews', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.2)' },
  { key: 'OFFER', label: 'Offers', color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.2)' },
  { key: 'REJECTED', label: 'Rejected', color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.2)' },
];

function AnimatedNumber({ value }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'inline-block' }}
    >
      {value}
    </motion.span>
  );
}

export default function StatsBar({ jobs }) {
  const counts = {
    total: jobs.length,
    APPLIED: jobs.filter(j => j.status?.toUpperCase() === 'APPLIED').length,
    INTERVIEW: jobs.filter(j => j.status?.toUpperCase() === 'INTERVIEW').length,
    OFFER: jobs.filter(j => j.status?.toUpperCase() === 'OFFER').length,
    REJECTED: jobs.filter(j => j.status?.toUpperCase() === 'REJECTED').length,
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 14,
      marginBottom: 32,
    }}>
      {STATS.map((stat, i) => (
        <motion.div
          key={stat.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.4 }}
          style={{
            background: stat.bg,
            border: `1px solid ${stat.border}`,
            borderRadius: 14,
            padding: '18px 20px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: -20, right: -20,
            width: 80, height: 80,
            borderRadius: '50%',
            background: `${stat.color}15`,
          }} />
          <div style={{ fontSize: 28, fontWeight: 800, color: stat.color, lineHeight: 1 }}>
            <AnimatedNumber value={counts[stat.key]} />
          </div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 6, fontWeight: 500 }}>
            {stat.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

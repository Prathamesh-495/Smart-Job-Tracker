import { motion } from 'framer-motion';

export default function EmptyState({ filter }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '80px 32px', textAlign: 'center',
      }}
    >
      <div style={{
        width: 100, height: 100,
        background: 'rgba(124,58,237,0.1)',
        border: '1px solid rgba(124,58,237,0.2)',
        borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 44, marginBottom: 24,
        animation: 'float 3s ease-in-out infinite',
      }}>
        {filter === 'AI_INSIGHTS' ? '🤖' : '🗂️'}
      </div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0', marginBottom: 8 }}>
        {filter === 'AI_INSIGHTS' ? 'No AI insights available' : filter === 'ALL' ? 'No applications yet' : `No ${filter.toLowerCase()} applications`}
      </h3>
      <p style={{ fontSize: 14, color: '#475569', maxWidth: 300 }}>
        {filter === 'AI_INSIGHTS'
          ? 'Add a job description when saving an application to get Groq-powered AI analysis!'
          : filter === 'ALL'
            ? 'Hit the + button to add your first job application and start tracking your journey!'
            : `You have no applications with "${filter}" status yet.`}
      </p>
      <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }`}</style>
    </motion.div>
  );
}

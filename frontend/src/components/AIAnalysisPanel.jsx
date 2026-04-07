import { motion, AnimatePresence } from 'framer-motion';
import { X, Brain, Sparkles } from 'lucide-react';
import StatusBadge from './StatusBadge';

function renderAnalysis(text) {
  if (!text) return null;
  return text.split('\n').map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <br key={i} />;
    if (trimmed.startsWith('##')) {
      return (
        <h3 key={i} style={{ fontSize: 15, fontWeight: 700, color: '#c4b5fd', marginTop: 18, marginBottom: 6 }}>
          {trimmed.replace(/^##\s*/, '')}
        </h3>
      );
    }
    if (trimmed.startsWith('#')) {
      return (
        <h2 key={i} style={{ fontSize: 17, fontWeight: 700, color: '#a78bfa', marginTop: 20, marginBottom: 8 }}>
          {trimmed.replace(/^#\s*/, '')}
        </h2>
      );
    }
    if (/^\d+\./.test(trimmed) || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      return (
        <div key={i} style={{
          display: 'flex', gap: 10, alignItems: 'flex-start',
          fontSize: 14, color: '#cbd5e1', lineHeight: 1.7, marginBottom: 4,
        }}>
          <span style={{ color: '#7c3aed', marginTop: 2, flexShrink: 0 }}>▸</span>
          <span>{trimmed.replace(/^[-*]\s/, '').replace(/^\d+\.\s/, '')}</span>
        </div>
      );
    }
    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      return (
        <p key={i} style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', marginBottom: 4 }}>
          {trimmed.replace(/\*\*/g, '')}
        </p>
      );
    }
    return (
      <p key={i} style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.7, marginBottom: 4 }}>
        {trimmed}
      </p>
    );
  });
}

export default function AIAnalysisPanel({ job, onClose }) {
  return (
    <AnimatePresence>
      {job && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(4px)',
              zIndex: 200,
            }}
          />
          {/* Panel */}
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 35 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0,
              width: 480, maxWidth: '95vw',
              background: '#0d0d26',
              borderLeft: '1px solid rgba(124,58,237,0.25)',
              zIndex: 201,
              overflowY: 'auto',
              display: 'flex', flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '24px 28px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              background: 'rgba(124,58,237,0.06)',
              position: 'sticky', top: 0,
              backdropFilter: 'blur(10px)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(124,58,237,0.2)',
                    border: '1px solid rgba(124,58,237,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Brain size={18} color="#a78bfa" />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>AI Analysis</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>Powered by Groq LLaMA</div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#94a3b8', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <X size={15} />
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{job.companyName}</span>
                <span style={{ fontSize: 12, color: '#475569' }}>•</span>
                <span style={{ fontSize: 13, color: '#94a3b8' }}>{job.jobTitle}</span>
                <StatusBadge status={job.status} size="sm" />
              </div>
            </div>

            {/* Analysis content */}
            <div style={{ padding: '24px 28px', flex: 1 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20,
              }}>
                <Sparkles size={14} color="#7c3aed" />
                <span style={{ fontSize: 12, fontWeight: 600, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Analysis Results
                </span>
              </div>
              <div style={{ lineHeight: 1.7 }}>
                {renderAnalysis(job.aiAnalysis)}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

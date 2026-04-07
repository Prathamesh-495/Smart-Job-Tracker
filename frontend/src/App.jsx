import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import './index.css';

export default function App() {
  return (
    <>
      <Dashboard />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f0f2e',
            color: '#f1f5f9',
            border: '1px solid rgba(124,58,237,0.25)',
            borderRadius: 12,
            fontSize: 14,
            fontFamily: 'Inter, sans-serif',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#0f0f2e' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#0f0f2e' },
          },
        }}
      />
    </>
  );
}

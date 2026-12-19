import { useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  FileText,
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import StatCard from './components/StatCard';
import UploadLogs from './components/UploadLogs';
import LogTable from './components/LogTable';
import { fetchLogs } from './services/logService';

import './App.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('');
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const loadLogs = async () => {
    setLoading(true);
    setApiError('');

    try {
      const response = await fetchLogs({
        q: search,
        level,
        page: 1,
        limit: 100,
      });

      setLogs(response.data.logs);
      setTotal(response.data.pagination.total);
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        error.message ||
        'Unable to connect to the backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadLogs();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, level]);

  const errorCount = logs.filter(
    (log) => log.level === 'ERROR'
  ).length;

  const warningCount = logs.filter(
    (log) => log.level === 'WARN'
  ).length;

  const infoCount = logs.filter(
    (log) => log.level === 'INFO'
  ).length;

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <header className="top-header">
          <div>
            <h1>
              {activePage === 'dashboard'
                ? 'Dashboard'
                : 'Log Explorer'}
            </h1>
            <p>Monitor and analyze your application logs.</p>
          </div>

          <div className="connection-status">
            <span className="status-dot"></span>
            LogLens
          </div>
        </header>

        {apiError && (
          <div className="error-banner">
            <AlertCircle size={18} />
            {apiError}
          </div>
        )}

        <section className="stats-grid">
          <StatCard
            title="Total Logs"
            value={total}
            icon={<FileText size={24} />}
            color="#6366f1"
          />

          <StatCard
            title="Info Logs"
            value={infoCount}
            icon={<Activity size={24} />}
            color="#0ea5e9"
          />

          <StatCard
            title="Warning Logs"
            value={warningCount}
            icon={<AlertTriangle size={24} />}
            color="#f59e0b"
          />

          <StatCard
            title="Error Logs"
            value={errorCount}
            icon={<AlertCircle size={24} />}
            color="#ef4444"
          />
        </section>

        {activePage === 'dashboard' && (
          <UploadLogs onUploadSuccess={loadLogs} />
        )}

        <LogTable
          logs={logs}
          search={search}
          setSearch={setSearch}
          level={level}
          setLevel={setLevel}
          loading={loading}
          onRefresh={loadLogs}
        />

        <footer className="app-footer">
          LogLens — Application Log Analysis Platform
        </footer>
      </main>
    </div>
  );
}

export default App;
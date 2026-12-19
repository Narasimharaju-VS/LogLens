import { LayoutDashboard, ScrollText, Activity } from 'lucide-react';

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Activity size={28} />
        <h2>LogLens</h2>
      </div>

      <p className="nav-heading">WORKSPACE</p>

      <nav>
        <button
          className={activePage === 'dashboard' ? 'nav-item active' : 'nav-item'}
          onClick={() => setActivePage('dashboard')}
        >
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button
          className={activePage === 'logs' ? 'nav-item active' : 'nav-item'}
          onClick={() => setActivePage('logs')}
        >
          <ScrollText size={19} />
          Log Explorer
        </button>
      </nav>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        API Connected
      </div>
    </aside>
  );
}

export default Sidebar;
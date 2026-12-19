import { Search, RefreshCw } from 'lucide-react';

function LogTable({
  logs,
  search,
  setSearch,
  level,
  setLevel,
  loading,
  onRefresh,
}) {
  const getSeverityClass = (severity) => {
    return `severity-badge ${severity.toLowerCase()}`;
  };

  return (
    <div className="log-card">
      <div className="section-heading">
        <div>
          <h3>Recent Application Logs</h3>
          <p>Search and inspect your application activity.</p>
        </div>

        <button className="refresh-button" onClick={onRefresh}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="filter-container">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search messages or services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="">All Severities</option>
          <option value="INFO">INFO</option>
          <option value="WARN">WARN</option>
          <option value="ERROR">ERROR</option>
          <option value="DEBUG">DEBUG</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Severity</th>
              <th>Service</th>
              <th>Message</th>
              <th>Timestamp</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4">Loading logs...</td>
              </tr>
            ) : logs.length === 0 ? (
              <tr>
                <td colSpan="4">No logs found.</td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log._id}>
                  <td>
                    <span className={getSeverityClass(log.level)}>
                      {log.level}
                    </span>
                  </td>

                  <td>{log.service}</td>

                  <td>{log.message}</td>

                  <td>
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LogTable;
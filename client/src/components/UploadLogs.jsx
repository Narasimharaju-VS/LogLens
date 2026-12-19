import { useState } from 'react';
import { UploadCloud, FileJson } from 'lucide-react';
import { uploadLogs } from '../services/logService';

function UploadLogs({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a JSON file.');
      setError(true);
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await uploadLogs(file);

      setMessage(
        `${response.data.insertedCount} logs uploaded successfully!`
      );

      setError(false);
      setFile(null);

      onUploadSuccess();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        err.response?.data?.error?.message ||
        'Upload failed. Please try again.'
      );
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-card">
      <div className="section-heading">
        <div>
          <h3>Upload Log Files</h3>
          <p>Import application logs using a JSON file.</p>
        </div>
        <UploadCloud size={24} />
      </div>

      <label className="upload-area">
        <FileJson size={35} />

        <strong>
          {file ? file.name : 'Choose a JSON file'}
        </strong>

        <span>Maximum file size: 2 MB</span>

        <input
          type="file"
          accept=".json,application/json"
          onChange={(e) => {
            setFile(e.target.files[0] || null);
            setMessage('');
          }}
          hidden
        />
      </label>

      <button
        className="primary-button"
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? 'Uploading...' : 'Upload Logs'}
      </button>

      {message && (
        <p className={error ? 'error-message' : 'success-message'}>
          {message}
        </p>
      )}
    </div>
  );
}

export default UploadLogs;
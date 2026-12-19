# LogLens – Intelligent Application Log Analysis Platform

LogLens is a MERN-stack web application designed to collect, store, search and filter application logs through a centralized dashboard.

It provides a simple interface for uploading JSON log files and inspecting application activity based on severity and search keywords.

## Features

- Upload application logs through JSON files.
- Store log records in MongoDB Atlas.
- View application logs in a centralized dashboard.
- Search logs by service name or message.
- Filter logs by severity: INFO, WARN, ERROR and DEBUG.
- Display log statistics.
- Validate uploaded JSON files and individual log entries.
- Centralized backend error handling.
- Responsive dashboard interface.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Validation | Zod |
| HTTP Client | Axios |
| Security | Helmet, CORS |

## Project Architecture

```text
LogLens/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── sample-logs.json
│   ├── .env.example
│   └── package.json
│
├── docs/
├── screenshots/
├── .gitignore
└── README.md
```

## Application Screenshots

Screenshots of the LogLens dashboard and application functionality are available in the `screenshots/` directory.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Narasimharaju-VS/LogLens.git
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
```

### 3. Start the backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| POST | `/api/logs/upload` | Upload JSON log files |
| GET | `/api/logs` | Retrieve application logs |
| GET | `/api/logs?level=ERROR` | Filter logs by severity |
| GET | `/api/logs?q=payment` | Search logs by service or message |

### Sample JSON Format

```json
[
  {
    "level": "INFO",
    "service": "auth-service",
    "message": "User logged in successfully",
    "timestamp": "2026-12-19T08:30:00.000Z"
  },
  {
    "level": "ERROR",
    "service": "payment-service",
    "message": "Payment processing failed",
    "timestamp": "2026-12-19T08:35:00.000Z"
  }
]
```

## Testing

The following workflows were tested during development:

- Backend MongoDB connection.
- JSON log file upload.
- Log retrieval from MongoDB.
- Search by service name and message.
- Severity-based filtering.
- Invalid JSON file rejection.
- Invalid log entry rejection.
- Frontend and backend integration.

## AI-Assisted Development

Code0 was used during development for backend architecture analysis and initial Express backend configuration.

Its suggestions were reviewed and independently verified during implementation.

Detailed prompts, contributions and development activities are documented in:

`docs/code0-usage.md`

## Known Limitations

- No user authentication or role-based access control.
- JSON file uploads are limited to 2 MB.
- The application currently focuses on file-based log ingestion rather than real-time log streaming.
- No production deployment is currently configured.

## Future Enhancements

- Real-time log monitoring.
- Advanced analytics and visualization.
- Log export functionality.
- Authentication and role-based access.

## Author

Developed as a technical assessment project using the MERN stack.
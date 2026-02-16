# ✈️ Airplane Tracker API

A simple Node.js REST API for tracking airplane flights with CI/CD pipeline implementation.

## 📋 Features

- Get all flights
- Search specific flight by ID
- Search flights by airline
- Health check endpoint
- Full CI/CD pipeline with GitHub Actions
- Docker containerization
- Automated testing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd airplane-tracker-app

# Install dependencies
npm install

# Run in development mode
npm run dev

# Run in production mode
npm start
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Docker

```bash
# Build Docker image
docker build -t airplane-tracker-api .

# Run container
docker run -p 3000:3000 airplane-tracker-api
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/flights` | Get all flights |
| GET | `/api/flights/:id` | Get flight by ID |
| GET | `/api/search?airline=xxx` | Search by airline |

## 🔄 CI/CD Pipeline

The project includes a complete GitHub Actions CI/CD pipeline that:

1. **Tests** - Runs automated tests
2. **Builds** - Creates production build
3. **Docker** - Builds Docker image
4. **Deploys** - Deploys to production
5. **Security** - Scans for vulnerabilities

## 📁 Project Structure

```
airplane-tracker-app/
├── app.js              # Main application
├── app.test.js         # Test suite
├── package.json        # Dependencies
├── Dockerfile          # Docker config
├── .github/
│   └── workflows/
│       └── ci-cd.yml   # CI/CD pipeline
└── README.md           # Documentation
```

## 🛠️ Technologies Used

- **Node.js** - Runtime
- **Express** - Web framework
- **Jest** - Testing framework
- **Docker** - Containerization
- **GitHub Actions** - CI/CD

## 📝 License

MIT License

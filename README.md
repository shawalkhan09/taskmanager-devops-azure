# Task Manager: End-to-End DevOps Deployment on Microsoft Azure

Course project for **Cloud Computing**. A small Task Manager web application, deployed to
**Azure App Service (Linux container)** through two independent CI/CD pipelines:

1. **Jenkins** (`Jenkinsfile`)
2. **GitHub Actions** (`.github/workflows/`)

## Features (3 modules)

| Module | What it does |
|---|---|
| Tasks | Create, list, complete (toggle) and delete tasks; assign a task to a user |
| Users | Create and list users |
| Dashboard | Live counts: users, tasks, done, pending |

System endpoints: `GET /health` (health check) and `GET /api/version` (version and environment).

## Technologies

- Node.js 22 and Express
- Jest and Supertest (automated tests)
- Git and GitHub (Issues, Pull Requests, Projects)
- Docker and Docker Hub
- Jenkins (CI/CD pipeline 1)
- GitHub Actions (CI/CD pipeline 2)
- Microsoft Azure App Service, Azure Monitor, Application Insights

## Run locally

```bash
npm install
npm test
npm start
```

Open http://localhost:3000

### Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Port the server listens on |
| `APP_ENV` | `development` | Shown on the page and in `/api/version` |
| `APP_VERSION` | `1.0.0` | Shown on the page and in `/api/version` |

Copy `.env.example` for reference. Never commit a real `.env` file.

## API

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/version` | Version and environment |
| GET | `/api/stats` | Dashboard counts |
| GET / POST | `/api/users` | List / create users |
| GET / POST | `/api/tasks` | List / create tasks |
| PATCH | `/api/tasks/:id/toggle` | Toggle done |
| DELETE | `/api/tasks/:id` | Delete a task |

## Docker

```bash
docker build --platform linux/amd64 -t shawalkhan09/taskmanager:1.0.0 .
docker run -d -p 8080:3000 shawalkhan09/taskmanager:1.0.0
```

## CI/CD

*(added in Steps 6 to 8)*

## Team

| Member | Role |
|---|---|
| (add name) | (add role) |

## Security

No passwords, tokens or keys are stored in this repository. Secrets live in GitHub Secrets,
Jenkins Credentials and Azure App Settings.

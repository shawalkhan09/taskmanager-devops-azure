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

Both pipelines deploy the same Docker image to the same Azure web app (`taskmanager-tayyaba0621`). The last pipeline to finish decides which version is live.

| Pipeline | Trigger | Stages |
|---|---|---|
| Jenkins (`Jenkinsfile`) | Polls GitHub every 2 minutes | checkout, install, build (lint), test, Docker build, publish to Docker Hub, deploy to Azure, verify |
| GitHub Actions (`.github/workflows/`) | Push to `main` | test, build and push image, deploy to Azure (OIDC login), verify |

- `ci.yml` runs lint, tests and a Docker build on every pull request.
- `deploy.yml` deploys on every push to `main`.
- `rollback.yml` redeploys any earlier image tag by hand.
- Image tags: `sha-<commit>` from GitHub Actions, `jenkins-<build>-<commit>` from Jenkins, plus `latest` and `1.0.0`.
- Live app: https://taskmanager-tayyaba0621.azurewebsites.net
- Docker Hub: https://hub.docker.com/r/shawalkhan09/taskmanager
- Secrets live only in GitHub Secrets and Jenkins Credentials. None are in this repository.

## Team

| Member | GitHub | Contribution |
|---|---|---|
| Shawal Khan | shawalkhan09 | Application and tests, repository and Git workflow, Azure App Service, GitHub Actions with OIDC, rollback workflow, release 1.1, technical report and diagrams |
| Tayyaba Dua Afzal | tayyabada | Dockerfile and Docker Hub, Azure App Service, Jenkins setup and Jenkinsfile, scenarios A to D, monitoring |

## Security

No passwords, tokens or keys are stored in this repository. Secrets live in GitHub Secrets,
Jenkins Credentials and Azure App Settings.

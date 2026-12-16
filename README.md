# Crypto Tracker — End-to-End DevOps CI/CD Project

A React-based cryptocurrency tracking application deployed on AWS EC2 using an automated CI/CD pipeline built with Jenkins, Docker, SonarQube, and Terraform.

## Project Overview

This project demonstrates how to build, test, analyze, containerize, and deploy a React application using DevOps tools and cloud infrastructure.

The Jenkins pipeline automates the application delivery process whenever changes are pushed to the GitHub repository.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| UI Libraries | Material UI, Framer Motion |
| Charts | Chart.js |
| API | CoinGecko API, Axios |
| Testing | Jest, React Testing Library |
| Code Quality | SonarQube |
| CI/CD | Jenkins |
| Containerization | Docker, Docker Hub |
| Web Server | Nginx |
| Cloud | AWS EC2 |
| Infrastructure as Code | Terraform |
| Operating System | Ubuntu Linux |

## Project Architecture

```text
Developer
    |
    | Git Push
    v
GitHub Repository
    |
    | SCM Polling
    v
Jenkins CI/CD Pipeline
    |
    |-- Checkout Source Code
    |
    |-- Verify Tools
    |
    |-- Install Dependencies (npm ci)
    |
    |-- Run Jest Tests with Coverage
    |
    |-- Build React Application
    |
    |-- SonarQube Code Analysis
    |
    |-- Build Docker Image
    |
    |-- Push Image to Docker Hub
    |
    |-- Deploy on AWS EC2
    |
    |-- HTTP Health Check
    v
Running Application
(AWS EC2 + Docker + Nginx)
```

## CI/CD Pipeline Stages

The Jenkins pipeline automates the following stages:

1. **Source Code Checkout:** Retrieves the latest application code from the GitHub main branch.

2. **Tool Verification:** Checks the required tools and versions in the Jenkins environment.

3. **Dependency Installation:** Installs project dependencies using `npm ci`.

4. **Automated Testing:** Executes Jest and React Testing Library tests and generates code coverage reports.

5. **React Production Build:** Creates an optimized production build of the React application.

6. **SonarQube Analysis:** Uploads source-code analysis and test coverage information to SonarQube.

7. **Docker Build:** Creates a production Docker image using a multi-stage Dockerfile.

8. **Docker Hub Push:** Publishes the Docker image to the Docker Hub repository.

9. **AWS EC2 Deployment:** Pulls the latest Docker image and deploys the application on the EC2 instance.

10. **Health Check:** Sends an HTTP request to verify that the deployed application is responding successfully.

## Test Results

Latest successful Jenkins pipeline:

| Metric | Result |
|---|---:|
| Test Suites Passed | 29 |
| Total Test Suites | 29 |
| Tests Passed | 175 |
| Total Tests | 175 |
| Statements Coverage | 98.30% |
| Branch Coverage | 97.00% |
| Functions Coverage | 96.22% |
| Lines Coverage | 98.28% |

## SonarQube Quality Gate

Latest analysis: December 16, 2026.

| Metric | Result |
|---|---:|
| Quality Gate | PASSED |
| New Issues | 0 |
| New Code Coverage | 91.1% |
| Required Coverage | 80% |
| Duplications | 0.0% |
| Maximum Allowed Duplications | 3.0% |
| Security Hotspots | 0 |

Note: SonarQube Community Build has limited security analysis. The Quality Gate result should not be interpreted as a complete security audit.

## Docker Configuration

The application uses a multi-stage Docker build:

- Node.js Alpine image for building the React application.
- Nginx Alpine image for serving the production build.
- Nginx configuration supports React single-page application routing.

**Docker Hub Repository:**

https://hub.docker.com/r/saitejahr1100/crypto-tracker

**Image:**

`saitejahr1100/crypto-tracker:latest`

**Build locally:**

```bash
docker build -t crypto-tracker:latest .
```

**Run locally:**

```bash
docker run -d -p 8081:80 --name crypto-tracker-test crypto-tracker:latest
```

**Open in browser:**

```text
http://localhost:8081
```

## AWS EC2 Deployment

The application is deployed on an Ubuntu EC2 instance.

Deployment details:

- Cloud provider: AWS
- Compute service: EC2
- Operating system: Ubuntu
- Container runtime: Docker
- Application web server: Nginx
- Container port: 80
- EC2 application port: 8081

The application container is named:

`crypto-tracker-test`

**Verify the running container:**

```bash
docker ps
```

**Check application health:**

```bash
curl -I http://localhost:8081
```

Expected response:

```text
HTTP/1.1 200 OK
```

## Infrastructure as Code — Terraform

Terraform was used to provision AWS infrastructure, including:

- VPC
- Public and private subnets
- Internet Gateway
- Route tables and routes
- Security groups
- EC2 instance

The infrastructure is organized into Terraform configuration files.

## Jenkins and Monitoring Access

The Jenkins and SonarQube services are hosted on the EC2 environment.

| Service | Local Access URL |
|---|---|
| Jenkins | http://localhost:9090 |
| SonarQube | http://localhost:9000 |

These local URLs are accessed through SSH port forwarding using PuTTY.

## Run the React Application Locally

**Prerequisites:**

- Node.js
- npm
- Git

**Clone the repository:**

```bash
git clone https://github.com/Saitejahr/crypto-tracker-app.git
```

**Navigate to the project:**

```bash
cd crypto-tracker-app
```

**Install dependencies:**

```bash
npm install
```

**Start the development server:**

```bash
npm start
```

Open:

http://localhost:3000

**Run tests:**

```bash
npm test -- --watchAll=false
```

**Generate production build:**

```bash
npm run build
```

## GitHub Repository

https://github.com/Saitejahr/crypto-tracker-app

## Project Outcomes

- Developed and containerized a React application.
- Implemented automated CI/CD using Jenkins.
- Integrated automated testing and code coverage reporting.
- Integrated SonarQube for static code analysis and Quality Gate evaluation.
- Published Docker images to Docker Hub.
- Automated application deployment on AWS EC2.
- Used Terraform to provision AWS infrastructure.
- Verified deployment through HTTP health checks.

## Author

Sai Teja H R

GitHub: https://github.com/Saitejahr


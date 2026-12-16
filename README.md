# Crypto Tracker — End-to-End DevOps CI/CD Project

A React-based cryptocurrency tracking application deployed on AWS EC2 using an automated CI/CD pipeline built with Jenkins, Docker, SonarQube, Terraform, Kubernetes, and Helm.

The project demonstrates an end-to-end DevOps workflow, from source code management and automated testing to containerization, deployment, and infrastructure monitoring.

## Project Overview

This project demonstrates how to build, test, analyze, containerize, and deploy a React application using DevOps tools and AWS cloud infrastructure.

The Jenkins pipeline automates application delivery whenever changes are detected in the GitHub repository.

The application is deployed in two ways:
- Docker container deployment on AWS EC2.
- Kubernetes deployment using K3s and Helm.

Prometheus and Grafana are integrated to monitor server and container performance.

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
| Container Orchestration | Kubernetes (K3s) |
| Deployment Management | Helm |
| Monitoring | Prometheus, Grafana |
| Infrastructure Metrics | Node Exporter, cAdvisor |
| Operating System | Ubuntu Linux |

## Project Architecture

```text
                  Developer
                      |
                   Git Push
                      |
                      v
                GitHub Repository
                      |
                  SCM Polling
                      |
                      v
                Jenkins Pipeline
                      |
          +-----------+------------+
          |           |            |
          v           v            v
      npm ci       Jest Tests   SonarQube
          |           |        Code Analysis
          +-----------+------------+
                      |
                      v
               React Production Build
                      |
                      v
                 Docker Build
                      |
                      v
                Docker Hub
                      |
             +--------+--------+
             |                 |
             v                 v
         AWS EC2           Kubernetes
         Docker            K3s Cluster
         Deployment             |
             |                  v
             |              Helm Chart
             |                  |
             v                  v
          Nginx             Application Pod
             |                  |
             +--------+---------+
                      |
                      v
                Running React App

          Monitoring and Observability
                      |
              +-------+-------+
              |               |
              v               v
          Prometheus        Grafana
              |
       +------+------+
       |             |
       v             v
   Node Exporter   cAdvisor
   Server Metrics  Container Metrics
```

## CI/CD Pipeline Stages

The Jenkins pipeline automates the following stages:

1. **Source Code Checkout:** Retrieves the latest application source code from the GitHub repository.

2. **Tool Verification:** Checks the required tools and versions in the Jenkins environment.

3. **Dependency Installation:** Installs project dependencies using `npm ci`.

4. **Automated Testing:** Executes Jest and React Testing Library tests and generates code coverage reports.

5. **React Production Build:** Creates an optimized production build of the React application.

6. **SonarQube Analysis:** Performs static code analysis and evaluates the Quality Gate.

7. **Docker Build:** Creates a production Docker image using a multi-stage Dockerfile.

8. **Docker Hub Push:** Publishes the Docker image to the Docker Hub repository.

9. **AWS EC2 Deployment:** Pulls the Docker image and deploys the application on EC2.

10. **Health Check:** Uses an HTTP request to verify that the deployed application responds successfully.

11. **Kubernetes Deployment:** Deploys the application to the K3s Kubernetes cluster using Helm.

12. **Deployment Verification:** Checks Kubernetes rollout status and verifies that the application pod is running.

## Test Results

Latest recorded successful Jenkins test results:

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

Latest verified analysis: December 16, 2026.

| Metric | Result |
|---|---:|
| Quality Gate | PASSED |
| Overall Code Coverage | 98.0% |
| Overall Code Duplication | 2.6% |
| Security Issues | 0 |
| Reliability Issues | 1 (Medium) |
| Maintainability Issues | 0 |

The Quality Gate passed with all configured conditions satisfied.

Note: SonarQube analysis is a code-quality check, not a complete security audit. Security testing should be performed separately.

## Docker Configuration

The application uses a multi-stage Docker build:

- Node.js Alpine image for building the React application.
- Nginx Alpine image for serving the production build.
- Nginx configuration supports React single-page application routing.

**Docker Hub Repository:**

https://hub.docker.com/r/saitejahr1100/crypto-tracker

**Published Images:**

```text
saitejahr1100/crypto-tracker:18
saitejahr1100/crypto-tracker:latest
```

Both tags were verified on Docker Hub and point to the same image digest.

**Build Docker image:**

```bash
docker build -t crypto-tracker:latest .
```

**Run Docker container:**

```bash
docker run -d -p 8081:80 --name crypto-tracker-test crypto-tracker:latest
```

**Open application:**

```text
http://localhost:8081
```

## AWS EC2 Deployment

The application is deployed on an Ubuntu EC2 instance.

Deployment details:

- Cloud provider: AWS
- Compute service: EC2
- Operating system: Ubuntu Linux
- Container runtime: Docker
- Application web server: Nginx
- Container port: 80
- EC2 application port: 8081

The EC2 deployment container is named:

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

The infrastructure is maintained using Terraform configuration files.

## Kubernetes and Helm Deployment

K3s is used to run a lightweight Kubernetes cluster on the EC2 Ubuntu server.

Helm is used to manage application deployment through a reusable Helm chart.

**Kubernetes namespace:**

`crypto-helm-test`

**Helm release:**

`crypto-tracker-test`

**Docker image:**

`saitejahr1100/crypto-tracker:18`

**Verify Kubernetes nodes:**

```bash
kubectl get nodes
```

**Check application pods:**

```bash
kubectl get pods -n crypto-helm-test
```

**Check Kubernetes services:**

```bash
kubectl get services -n crypto-helm-test
```

**Check deployment rollout:**

```bash
kubectl rollout status deployment/crypto-tracker-test -n crypto-helm-test
```

The application is exposed through a Kubernetes NodePort service.

Verified NodePort:

`30081`

## Monitoring and Observability

Prometheus and Grafana are integrated to monitor the EC2 server and Docker containers.

**Monitoring components:**

| Component | Purpose |
|---|---|
| Prometheus | Collects and stores metrics |
| Grafana | Visualizes metrics through dashboards |
| Node Exporter | Collects Linux server metrics |
| cAdvisor | Collects Docker container metrics |

### Grafana Dashboard

Dashboard name:

`Crypto Tracker - DevOps Monitoring`

The dashboard contains seven monitoring panels:

1. CPU Usage (%)
2. RAM Usage (%)
3. Disk Usage (%)
4. Docker Container CPU Usage
5. Docker Container Memory Usage
6. Server Uptime
7. Network Traffic (Incoming / Outgoing)

### Monitoring Access

| Service | Local Access URL |
|---|---|
| Jenkins | http://localhost:9090 |
| SonarQube | http://localhost:9000 |
| Grafana | http://localhost:3000 |
| Prometheus | http://localhost:9091 |

These services are accessed through SSH port forwarding using PuTTY.

Prometheus targets for Prometheus, Node Exporter, and cAdvisor were verified as UP.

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

## Project Outcomes

- Developed and containerized a React cryptocurrency tracking application.
- Implemented automated CI/CD using Jenkins.
- Integrated automated testing and code coverage reporting.
- Integrated SonarQube for static code analysis and Quality Gate evaluation.
- Published Docker images to Docker Hub.
- Automated application deployment on AWS EC2.
- Provisioned cloud infrastructure using Terraform.
- Deployed the application to Kubernetes using K3s and Helm.
- Configured Prometheus and Grafana for infrastructure monitoring.
- Integrated Node Exporter and cAdvisor for server and container metrics.
- Verified application deployment through HTTP health checks and Kubernetes rollout checks.

## GitHub Repository

https://github.com/Saitejahr/crypto-tracker-app

## Docker Hub Repository

https://hub.docker.com/r/saitejahr1100/crypto-tracker

## Author

**Sai Teja H R**

GitHub: https://github.com/Saitejahr

## Project Screenshots

### 1. Crypto Tracker Application
![Crypto Tracker Application](screenshots/crypto-tracker-app.png)

### 2. Jenkins CI/CD Pipeline
![Jenkins Pipeline](screenshots/jenkins-pipeline.png)

### 3. SonarQube Quality Gate
![SonarQube Quality Gate](screenshots/sonarqube-quality-gate.png)

### 4. Kubernetes Deployment
![Kubernetes Deployment](screenshots/kubernetes-deployment.png)

### 5. Grafana Monitoring Dashboard
![Grafana Dashboard](screenshots/grafana-dashboard.png)
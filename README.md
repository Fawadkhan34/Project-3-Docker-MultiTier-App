# Project 3: Docker Containerisation of a Multi-Tier Application

## Architecture Diagram

````text
                +----------------------+
                |      User Browser    |
                +----------+-----------+
                           |
                           v
                +----------------------+
                | React Frontend       |
                | Container (Port3000) |
                +----------+-----------+
                           |
                           v
                +----------------------+
                | Node.js Backend API  |
                | Container (Port5000) |
                +----------+-----------+
                           |
                           v
                +----------------------+
                | MySQL Database       |
                | Container (Port3306) |
                +----------------------+

Docker Compose manages all services with:
- Docker Network
- Named Volume
- Health Checks
``>

## Description
This project demonstrates how to containerise and orchestrate a three-tier web application using Docker and Docker Compose. The application consists of a React frontend, a Node.js/Express backend API, and a MySQL database. Each service runs in its own isolated container and communicates over a Docker network.

The goal of this project is to solve the classic **“works on my machine”** problem by creating consistent environments across development, testing, and production.

---

## Architecture

```text
Browser → React Frontend → Node.js Backend API → MySQL Database
````

### Components

* **Frontend:** React-based dashboard UI
* **Backend:** Node.js + Express REST API
* **Database:** MySQL for employee data storage
* **Containerisation:** Docker
* **Orchestration:** Docker Compose
* **Security Scanning:** Trivy
* **CI/CD:** GitHub Actions

---

## Features

* View employee records from MySQL
* Add employee
* Delete employee
* Dockerized frontend, backend, and database
* Persistent storage using Docker volumes
* Health checks for service monitoring
* Docker image vulnerability scanning
* Automated CI/CD pipeline

---

## Tech Stack

* React
* Node.js
* Express.js
* MySQL
* Docker
* Docker Compose
* Docker Hub
* Trivy
* GitHub Actions
* AWS EC2

---

## Step-by-Step Implementation

### Step 1: Launch EC2 Server

* Created Ubuntu EC2 instance on AWS.
* Opened inbound ports:

  * 22 (SSH)
  * 3000 (Frontend)
  * 5000 (Backend)
  * 3306 (MySQL)

### Step 2: Install Dependencies

Installed:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install git docker.io docker-compose-v2 nodejs npm -y
```

### Step 3: Create Project Structure

```bash
Project-3-Docker-MultiTier-App/
├── frontend/
├── backend/
├── mysql/
├── docker-compose.yml
└── .github/workflows/
```

### Step 4: Build Frontend Application

* Created React application.
* Designed professional dashboard UI.
* Displayed employee data dynamically.

### Step 5: Build Backend API

Created REST APIs:

* `GET /employees`
* `POST /employees`
* `DELETE /employees/:id`
* `GET /health`

### Step 6: Configure MySQL Database

Created database:

```sql
CREATE DATABASE devopsdb;
```

Created table:

```sql
CREATE TABLE employees (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(100),
 department VARCHAR(100),
 role VARCHAR(100),
 status VARCHAR(50)
);
```

Inserted sample records.

### Step 7: Dockerize Backend

Created Dockerfile with:

* Node base image
* non-root user
* healthcheck

### Step 8: Dockerize Frontend

Created multi-stage Dockerfile:

* Build stage using Node
* Serve stage using Nginx

### Step 9: Docker Compose Setup

Configured:

* frontend service
* backend service
* db service
* named network
* named volume

Run:

```bash
docker compose up --build -d
```

### Step 10: Push Images to Docker Hub

```bash
docker push reddijagadeesh1/frontend:v1.0.0  # 94.1MB
docker push reddijagadeesh1/backend:v1.0.0   # 209MB
```

### Step 11: Scan Images Using Trivy

```bash
trivy image reddijagadeesh1/frontend:v1.0.0
trivy image reddijagadeesh1/backend:v1.0.0
```

### Step 12: Configure GitHub Actions

Created workflow to:

* checkout code
* build images
* scan with Trivy

### Step 13: Testing

Frontend:

```text
http://13.53.43.67:3000
```

Backend:

```text
http://13.53.43.67:5000/employees
```

---

## Folder Structure

```text
Project-3-Docker-MultiTier-App/
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── .dockerignore
├── backend/
│   ├── server.js
│   ├── Dockerfile
│   └── .dockerignore
├── docker-compose.yml
└── .github/workflows/docker.yml
```

---

## Challenges and Solutions

### 1. Database Connection Issues

**Problem:** Backend retrying DB connection.

**Solution:** Updated DB_HOST to Docker Compose service name `db`.

### 2. Frontend Not Fetching Data

**Problem:** Wrong API URL / stale build.

**Solution:** Corrected fetch URL and rebuilt containers.

### 3. Large Docker Images

**Solution:** Used multi-stage builds.

---

## Best Practices Implemented

* Multi-stage Dockerfiles
* Non-root containers
* Healthchecks
* Environment variables
* Named volumes for DB persistence
* Vulnerability scanning
* Automated CI/CD

---

## Future Enhancements

* Edit employee functionality
* Authentication
* Deploy on Kubernetes / EKS
* HTTPS with Nginx reverse proxy

---

## Author

REDDI JAGADEESWARA RAO

# Project 3: Docker Containerisation of a Multi-Tier Application
This project demonstrates the containerisation and orchestration of a production-style multi-tier web application using Docker and Docker Compose. The application follows a three-tier architecture consisting of a React frontend, a Node.js + Express.js backend API, and a MySQL database, each running in its own isolated container.

The frontend provides an interactive employee management dashboard where users can view, add, and delete employee records. The backend exposes REST APIs to handle business logic and database communication, while MySQL stores persistent employee data using Docker volumes.

To ensure portability and consistency across environments, multi-stage Dockerfiles were used to optimize image size and improve build efficiency. Service orchestration, networking, environment variables, and health checks were configured through Docker Compose.

For security and automation, Docker images were scanned using Trivy to identify vulnerabilities, and a CI/CD pipeline was implemented using GitHub Actions to automate code checkout, image builds, and security scanning.

This project successfully showcases practical DevOps skills in containerisation, service orchestration, image optimization, security scanning, and CI/CD automation.

## Architecture Diagram
<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/736ff35c-abed-4340-bd4d-bc416a1d8f13" />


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
    
  <img width="1576" height="311" alt="Screenshot 2026-04-29 191141" src="https://github.com/user-attachments/assets/85f5a068-e1cc-4682-bfec-9e763868200a" />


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

  <img width="1911" height="879" alt="Screenshot 2026-04-29 163816" src="https://github.com/user-attachments/assets/339ffeb0-f35b-4ff4-ac6d-fe062078a919" />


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
<img width="1774" height="415" alt="Screenshot 2026-04-29 185858" src="https://github.com/user-attachments/assets/c97cf80d-6d4c-4b8d-a0ae-30850dcc7886" />


### Step 7: Dockerize Backend

Created Dockerfile with:

* Node base image
* non-root user
* healthcheck
  
<img width="547" height="328" alt="Screenshot 2026-04-29 144402" src="https://github.com/user-attachments/assets/b26ce539-5c1d-4c79-a5fb-db4a1b394601" />

### Step 8: Dockerize Frontend

Created multi-stage Dockerfile:

* Build stage using Node
* Serve stage using Nginx
  
<img width="709" height="385" alt="Screenshot 2026-04-29 143651" src="https://github.com/user-attachments/assets/af27dae9-375e-421e-80b0-3048ad0ada30" />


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
<img width="769" height="323" alt="Screenshot 2026-04-29 150508" src="https://github.com/user-attachments/assets/a021969f-c51d-4281-9c80-b3b5ac29e94e" />

<img width="1896" height="359" alt="Screenshot 2026-04-29 190727" src="https://github.com/user-attachments/assets/a77f51ad-8192-4d59-a092-dee9227ce2ba" />

<img width="1897" height="236" alt="Screenshot 2026-04-29 190752" src="https://github.com/user-attachments/assets/32a1d3aa-1c0c-4acd-bb38-9d6127029337" />

### Step 10: Push Images to Docker Hub

```bash
docker push reddijagadeesh1/frontend:v1.0.0  # 94.1MB
docker push reddijagadeesh1/backend:v1.0.0   # 209MB
```
<img width="1897" height="855" alt="Screenshot 2026-04-29 163858" src="https://github.com/user-attachments/assets/26fb5bc4-20b2-42a5-be71-d581a8bb04e9" />

<img width="1899" height="784" alt="Screenshot 2026-04-29 163923" src="https://github.com/user-attachments/assets/16e652ea-380c-43d9-828c-2b69d4991fab" />

### Step 11: Scan Images Using Trivy

```bash
trivy image reddijagadeesh1/frontend:v1.0.0
trivy image reddijagadeesh1/backend:v1.0.0
```
<img width="1828" height="517" alt="Screenshot 2026-04-29 160413" src="https://github.com/user-attachments/assets/ea89efa9-a7c3-47f6-be3e-c526e895f2ce" />


### Step 12: Configure GitHub Actions

Created workflow to:

* checkout code
* build images
* scan with Trivy

<img width="1919" height="878" alt="Screenshot 2026-04-29 163801" src="https://github.com/user-attachments/assets/320a1eb8-d24e-408c-aacb-abd88c738428" />

<img width="1898" height="869" alt="Screenshot 2026-04-29 163749" src="https://github.com/user-attachments/assets/ae924d6a-6338-4450-a67b-b5cb124f0d15" />


### Step 13: Testing

Frontend:

```text
http://13.53.43.67:3000
```
<img width="1911" height="879" alt="Screenshot 2026-04-29 163816" src="https://github.com/user-attachments/assets/5a7ca7b4-4a77-4b2e-a970-9aa8697f8fd1" />

Backend:

```text
http://13.53.43.67:5000/employees
```
<img width="1774" height="415" alt="Screenshot 2026-04-29 185858" src="https://github.com/user-attachments/assets/58b8506c-c307-4dc1-b5f4-ba9719bebdbb" />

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


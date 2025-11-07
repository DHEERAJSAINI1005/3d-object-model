# 3D Visualization Web Application

A web application to upload, view, and interact with 3D models (.obj, .glb) with user authentication, interaction state persistence, and cloud deployment.

---

## Features

- Upload and visualize 3D models using **Three.js**
- Rotate, zoom, and pan 3D objects
- Save camera positions and interaction states across sessions
- User authentication (JWT) with registration, login, and logout
- Data persistence using **MongoDB** hosted on AWS
- Secure file storage on **AWS S3**
- Optimized for performance and scalability

---

## Architecture

**Frontend (React)**  
- 3D object viewer using Three.js  
- Camera controls and state management (Context API / Redux)  
- API calls for authentication, file uploads, and saving interaction states  

**Backend (Node.js + Express)**  
- RESTful APIs for authentication and 3D file management  
- JWT-based user authentication  
- Multer middleware for file uploads  
- MongoDB driver for database operations  

**Database (MongoDB)**  
- Users, Objects, and CameraStates collections  
- Hosted on MongoDB Atlas with replication and auto-scaling  

**AWS Services**  
- **EC2** – Hosts backend server  
- **S3** – Stores 3D model files  
- **CloudFront** – CDN for static assets  
- **Auto Scaling & Load Balancer** – Ensures high availability  
- **MongoDB Atlas** – Cloud-hosted database  

---

## Security Measures

- JWT authentication for secure sessions  
- Passwords encrypted with bcrypt  
- HTTPS with SSL certificates (AWS ACM)  
- CORS restricted to frontend domain  
- File validation (only .obj/.glb, limited size)

---

## Optimizations

- Lazy loading and code splitting in React  
- Caching of API responses and camera positions  
- Chunked uploads for large files  
- Modular backend structure for maintainability

---

## Installation

```bash
# Clone the repository
git clone https://github.com/username/project-name.git

# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev

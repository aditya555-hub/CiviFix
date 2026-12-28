# CivicFix – Smart Civic Complaint Management System

<p align="center">
  <strong>A MERN Stack Citizen Complaint Management Platform</strong>
</p>

<p align="center">
  <a href="https://civi-fix-wheat.vercel.app">Live Website</a> •
  <a href="https://github.com/aditya555-hub/CiviFix">GitHub Repository</a> •
  <a href="https://civicfix-backend-56vr.onrender.com">Backend API</a>
</p>

## About the Project

CivicFix is a full-stack web application that helps citizens report local civic problems, track complaint progress, and contribute to improving their communities.

The platform provides separate experiences for citizens and administrators, making complaint management more organized and transparent.

## Live Demo

- **Frontend:** https://civi-fix-wheat.vercel.app
- **Backend:** https://civicfix-backend-56vr.onrender.com
- **Repository:** https://github.com/aditya555-hub/CiviFix

## Screenshots

Add screenshots of your actual application in the `docs/screenshots/` folder.

### Home Page
![CivicFix Home Page](docs/screenshots/home.png)

### Login Page
![CivicFix Login Page](docs/screenshots/login.png)

### User Dashboard
![CivicFix User Dashboard](docs/screenshots/dashboard.png)

### Report Complaint
![CivicFix Report Complaint](docs/screenshots/report-complaint.png)

### Complaint Details
![CivicFix Complaint Details](docs/screenshots/complaint-details.png)

### Admin Dashboard
![CivicFix Admin Dashboard](docs/screenshots/admin-dashboard.png)

## Features

### User Features
- User registration and login
- Secure JWT authentication
- Submit civic complaints
- Upload complaint images
- View personal complaints
- Track complaint status
- View individual complaint details
- Search and filter complaints

### Admin Features
- View all submitted complaints
- Update complaint status
- Delete complaints
- Manage complaint progress
- Role-based access control

### Security Features
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes
- Admin authorization middleware
- Helmet security headers
- Login and registration rate limiting

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Image Upload | Cloudinary, Multer |
| Security | Helmet, CORS, Express Rate Limit |
| Deployment | Vercel, Render |

## Project Structure

```text
CiviFix/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── docs/
│   └── screenshots/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/aditya555-hub/CiviFix.git
cd CiviFix
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a template.

Configure these environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

For local development, make sure the frontend API base URL points to your local backend.

## Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Get user profile |
| POST | `/api/complaints` | Submit a complaint |
| GET | `/api/complaints` | Get complaints |
| GET | `/api/complaints/:id` | Get complaint details |
| PUT | `/api/complaints/:id` | Update complaint status |
| DELETE | `/api/complaints/:id` | Delete a complaint |

Protected endpoints require a valid JWT token. Updating and deleting complaints require admin authorization.

## Deployment

- Frontend hosted on Vercel.
- Backend hosted on Render.
- Database hosted on MongoDB Atlas.
- Complaint images stored using Cloudinary.

## Future Improvements

- Email notifications for complaint updates
- Real-time complaint status notifications
- Map integration for complaint locations
- Advanced analytics and reporting

## Author

Developed as a B.Tech Computer Science and Engineering project.

**Project:** CivicFix  
**Category:** Full Stack Web Development  
**Architecture:** MERN Stack
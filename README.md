# CivicFix – Smart Civic Complaint Management System

CivicFix is a MERN Stack web application that helps citizens report local civic problems, track complaint status, and improve their communities.

## Features

- User registration and login
- Secure authentication using JWT
- Password hashing using bcrypt
- Submit civic complaints
- Upload complaint images using Cloudinary
- Track complaint status
- View individual complaint details
- Search and filter complaints
- Admin dashboard
- Admin complaint status management
- Admin complaint deletion
- Role-based authorization
- Responsive user interface

## Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Image Storage**
- Cloudinary
- Multer

**Security**
- Helmet
- Express Rate Limit
- CORS

## Project Structure

civicfix/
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
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd civicfix
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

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

Open the local frontend URL provided by Vite, usually:

http://localhost:5173

## Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get user profile |
| POST | /api/complaints | Submit complaint |
| GET | /api/complaints | Get complaints |
| GET | /api/complaints/:id | Get complaint details |
| PUT | /api/complaints/:id | Update complaint status |
| DELETE | /api/complaints/:id | Delete complaint |

Protected endpoints require a valid JWT token. Complaint status updates and deletion require admin authorization.

## Future Improvements

- Email notifications
- Real-time complaint status updates
- Google Maps integration
- Complaint analytics
- Production deployment

## Author

Developed as a B.Tech Computer Science and Engineering project.

**Project:** CivicFix  
**Type:** Full Stack Web Development  
**Architecture:** MERN Stack

# TrackFit - Full-Stack Fitness Management Platform

![TrackFit Logo](https://img.shields.io/badge/TrackFit-Fitness%20Management-blue?style=for-the-badge&logo=react)

A comprehensive full-stack web application that connects fitness professionals with clients, enabling personalized workout management, progress tracking, and goal-oriented fitness planning. This collaborative group project demonstrates modern web development practices and cloud deployment.

## 🚀 Live Demo

- **Backend**: [Deploy to Render](https://render.com)
- **Database**: MongoDB Atlas

## 🎯 Features

### For Clients (Goal-Oriented Users)
- 👤 **User Registration & Authentication** - Secure account creation and login
- 🏋️ **Workout Management** - View assigned workouts and track progress
- 📊 **Progress Tracking** - Monitor fitness goals and achievements
- 👨‍💼 **Trainer Assignment** - Automatic pairing with fitness professionals
- 📱 **Responsive Design** - Works seamlessly on all devices

### For Trainers (Support Role Users)
- 👥 **Client Management** - View and manage assigned clients
- 🏋️‍♂️ **Workout Creation** - Build custom workout plans with detailed exercises
- 📈 **Progress Monitoring** - Track client progress and completion rates
- 🎯 **Goal Setting** - Help clients set and achieve fitness objectives
- 📊 **Analytics Dashboard** - Comprehensive client insights

## 🛠️ Technical Stack

### Frontend
- **React 18** - Modern component-based UI framework
- **React Router DOM** - Client-side routing and navigation
- **CSS Modules** - Scoped styling for maintainable code
- **Responsive Design** - Mobile-first approach

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - RESTful API framework
- **Mongoose** - MongoDB object modeling
- **JWT Authentication** - Secure user authentication
- **CORS** - Cross-origin resource sharing

### Database & Deployment
- **MongoDB Atlas** - Cloud-hosted NoSQL database
- **Render** - Backend hosting (free tier)
- **Vercel** - Frontend hosting (free tier)
- **Git** - Version control and collaboration

## 🏗️ Project Structure

```
TrackFit/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service functions
│   │   └── css/            # Styling files
│   └── package.json
├── backend/                 # Node.js backend application
│   ├── controllers/         # Route controllers
│   ├── models/             # Database schemas
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   └── package.json
├── docs/                   # Project documentation
└── README.md
```

## 🚀 Quick Start


### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tanyatruong/TrackFit-FinalProject.git
   cd TrackFit-FinalProject
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Create backend environment file
   cd ../backend
   cp .env.example .env
   # Edit .env with your MongoDB Atlas connection string
   ```

4. **Start the application**
   ```bash
   # From root directory
   npm start
   ```

   This will start both frontend (http://localhost:3000) and backend (http://localhost:8000) servers.

## 🔧 Development

### Available Scripts

- `npm start` - Start both frontend and backend servers
- `npm run build` - Build frontend for production
- `npm run deploy` - Prepare for deployment


### Demo Accounts
- **Client**: `sarah.client@trackfit.com` / `client123`
- **Trainer**: `alex.trainer@trackfit.com` / `trainer123`

---

**Built with ❤️ by the TrackFit Team**

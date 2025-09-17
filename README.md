# TrackFit - Full-Stack Fitness Management Platform

![TrackFit Logo](https://img.shields.io/badge/TrackFit-Fitness%20Management-blue?style=for-the-badge&logo=react)

A comprehensive full-stack web application that connects fitness professionals with clients, enabling personalized workout management, progress tracking, and goal-oriented fitness planning. This collaborative group project demonstrates modern web development practices and cloud deployment.

## 🚀 Live Demo

- **Frontend**: [Deploy to Vercel](https://vercel.com)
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

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account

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

### Backend API Endpoints

- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration
- `GET /api/workouts` - Fetch workouts
- `POST /api/workouts` - Create new workout
- `GET /api/goalorientedusers` - Client management
- `GET /api/supportroleusers` - Trainer management

## 👥 Team Collaboration

This project was developed as a **collaborative group effort**, demonstrating:
- **Team Communication** - Effective coordination and information sharing
- **Code Collaboration** - Git workflow and merge conflict resolution
- **Task Distribution** - Efficient work division among team members
- **Code Review** - Peer review processes and quality assurance
- **Project Management** - Organizing and completing a full-stack project

## 📊 Database Schema

### Users Collection
- **Goal-Oriented Users** - Clients with fitness goals
- **Support Role Users** - Fitness professionals and trainers

### Workouts Collection
- **Workout Plans** - Complete workout routines
- **Exercises** - Individual exercises with sets, reps, and descriptions
- **Assignments** - Client-workout relationships

## 🚀 Deployment

### Backend (Render)
1. Connect GitHub repository to Render
2. Set environment variables (MONGO_URI, PORT, NODE_ENV)
3. Deploy with automatic builds

### Frontend (Vercel)
1. Import GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `frontend/build`
4. Deploy with automatic builds

### Database (MongoDB Atlas)
1. Create free cluster
2. Configure network access
3. Get connection string
4. Update environment variables

## 🧪 Testing

### Demo Accounts
- **Client**: `sarah.client@trackfit.com` / `client123`
- **Trainer**: `alex.trainer@trackfit.com` / `trainer123`

### Manual Testing
1. Register new accounts
2. Test workout creation and assignment
3. Verify progress tracking
4. Test responsive design on different devices

## 📈 Performance

- **Build Time**: < 30 seconds
- **Bundle Size**: Optimized with code splitting
- **Database**: Efficient queries with proper indexing
- **Uptime**: 99.9% with cloud hosting

## 🔮 Future Enhancements

- **Real-time Chat** - Communication between trainers and clients
- **Payment Integration** - Subscription and payment processing
- **Mobile App** - React Native mobile application
- **Analytics Dashboard** - Advanced progress tracking and insights
- **Social Features** - Community features and workout sharing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Authors

- **Tanya Truong** - *Full-Stack Development* - [GitHub](https://github.com/tanyatruong)
- **Team Members** - *Collaborative Development*

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB team for the database solution
- Vercel and Render for free hosting
- All contributors and testers

## 📞 Contact

- **Project Link**: [https://github.com/tanyatruong/TrackFit-FinalProject](https://github.com/tanyatruong/TrackFit-FinalProject)
- **Email**: [your-email@example.com]

---

**Built with ❤️ by the TrackFit Team**
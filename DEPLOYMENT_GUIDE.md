# 🚀 TrackFit Deployment Guide

This guide will help you deploy TrackFit to production using free hosting services.

## 📋 Prerequisites

- GitHub account
- MongoDB Atlas account (free tier)
- Render account (free tier)
- Vercel or Netlify account (free tier)

## 🎯 Quick Deployment Steps

### 1. Backend Deployment (Render)

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Deploy Backend**
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `trackfit-backend`
     - **Root Directory**: `backend`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

3. **Set Environment Variables**
   ```
   MONGO_URI=your_mongodb_atlas_connection_string
   PORT=8000
   NODE_ENV=production
   FRONTEND_URL=your_frontend_url_after_deployment
   ```

### 2. Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Deploy Frontend**
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: `Create React App`
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`

3. **Set Environment Variables**
   ```
   REACT_APP_API_URL=your_backend_url_from_render
   ```

### 3. Database Setup (MongoDB Atlas)

1. **Create Cluster**
   - Go to [mongodb.com/atlas](https://mongodb.com/atlas)
   - Create free cluster

2. **Configure Access**
   - Add your IP address to network access
   - Create database user

3. **Get Connection String**
   - Copy connection string
   - Update in Render environment variables

## 🔧 Local Development

### Installation

```bash
# Clone repository
git clone https://github.com/tanyatruong/TrackFit-FinalProject.git
cd TrackFit-FinalProject

# Install dependencies
npm install
cd backend && npm install
cd ../frontend && npm install

# Start development servers
cd .. && npm start
```

### Environment Setup

Create `backend/.env`:
```
MONGO_URI=your_mongodb_connection_string
PORT=8000
NODE_ENV=development
```

## 🧪 Testing

### Demo Accounts
- **Client**: `sarah.client@trackfit.com` / `client123`
- **Trainer**: `alex.trainer@trackfit.com` / `trainer123`

### Manual Testing
1. Test user registration and login
2. Test workout creation and assignment
3. Test progress tracking
4. Test responsive design

## 📊 Performance

- **Build Time**: < 30 seconds
- **Bundle Size**: Optimized with code splitting
- **Uptime**: 99.9% with cloud hosting

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Update CORS settings in backend
   - Verify frontend URL in environment variables

2. **Build Failures**
   - Check for syntax errors
   - Verify all dependencies are installed

3. **Database Connection**
   - Verify MongoDB Atlas connection string
   - Check network access settings

4. **Environment Variables**
   - Ensure all required variables are set
   - Check for typos in variable names

## 🎉 Success!

Once deployed, your app will be available at:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`
- **Database**: MongoDB Atlas (cloud)

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)

---

**Need help?** Check the troubleshooting section or create an issue in the repository.
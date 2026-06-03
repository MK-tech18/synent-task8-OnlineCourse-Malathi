# Quick Start Guide

Get your Course Planner LMS up and running in 5 minutes!

## Prerequisites Check

```bash
# Verify Node.js is installed
node --version  # Should be v14 or higher

# Verify npm is installed
npm --version
```

## 1. Clone & Navigate

```bash
git clone <your-repo-url>
cd course_planner
```

## 2. Install Dependencies

```bash
npm run install:all
```

This will install dependencies for backend, frontend, and root.

## 3. Create Environment Files

### Backend .env

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your details (see INSTALLATION.md for detailed instructions)

### Frontend .env

```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env` with your API URL and Firebase config

## 4. Start the Application

From the root directory:

```bash
npm run dev
```

This starts both backend and frontend concurrently:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

## 5. Access the Application

Open your browser and go to: **http://localhost:3000**

## Test the Application

### Create Test Account
1. Click "Register"
2. Fill in details:
   - Email: `student@example.com`
   - Password: `password123`
   - Role: Student
3. Click Register

### Login
1. Click "Login"
2. Enter credentials:
   - Email: `student@example.com`
   - Password: `password123`
3. Click Login

### Explore Features
- Click "Courses" to browse available courses
- Go to "Dashboard" to see your courses

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
# Mac/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Dependencies Not Installing
```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### MongoDB Connection Error
- Check your connection string in `.env`
- Verify IP whitelist in MongoDB Atlas
- Ensure internet connection

### Module Not Found
```bash
# Reinstall dependencies
npm install

# For frontend
cd frontend && npm install

# For backend
cd ../backend && npm install
```

## Next Steps

1. **Read the full documentation**
   - [README.md](README.md) - Complete overview
   - [INSTALLATION.md](INSTALLATION.md) - Detailed setup
   - [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference
   - [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Folder structure

2. **Explore the code**
   - Backend: `backend/src/`
   - Frontend: `frontend/src/`

3. **Test with Postman**
   - Import API collection
   - Test endpoints with sample data

4. **Customize for your needs**
   - Update branding
   - Modify UI components
   - Add custom features

## File Locations Quick Reference

| Item | Location |
|------|----------|
| Backend Config | `backend/src/config/` |
| Models | `backend/src/models/` |
| API Controllers | `backend/src/controllers/` |
| API Routes | `backend/src/routes/` |
| React Pages | `frontend/src/pages/` |
| React Components | `frontend/src/components/` |
| API Services | `frontend/src/services/` |
| State Management | `frontend/src/context/` |

## Useful Commands

```bash
# Backend only
cd backend && npm run dev

# Frontend only
cd frontend && npm start

# Build for production
npm run build

# Run tests
npm test

# Check for lint errors
npm run lint
```

## Environment Variables Needed

### Backend (.env)
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### Frontend (.env)
```
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## Getting Help

1. Check the detailed [INSTALLATION.md](INSTALLATION.md)
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API endpoints
3. Check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for file organization
4. Create an issue on GitHub with details and error messages

## What's Included

✅ Complete Backend (Node.js + Express + MongoDB)
✅ Complete Frontend (React with Tailwind CSS)
✅ User Authentication (JWT)
✅ Course Management
✅ Student Enrollments
✅ Payment Integration (Razorpay)
✅ Notifications (Firebase FCM)
✅ Email Notifications
✅ Rate Limiting & Security
✅ Error Handling
✅ Input Validation
✅ API Documentation
✅ Comprehensive Setup Guides

## Ready to Code?

Start developing! Here are some good first tasks:

1. Add a new component to the frontend
2. Create a new API endpoint
3. Customize the UI with your branding
4. Add more features to an existing module

Happy coding! 🚀

---

For detailed setup instructions, see [INSTALLATION.md](INSTALLATION.md)

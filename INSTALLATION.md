# Course Planner LMS - Installation Guide

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Razorpay Account** - [Sign up](https://razorpay.com/)
- **Firebase Project** - [Create](https://console.firebase.google.com/)
- **Git** - [Download](https://git-scm.com/)
- **VS Code** (optional but recommended) - [Download](https://code.visualstudio.com/)

## Step-by-Step Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd course_planner
```

### 2. Install All Dependencies

```bash
npm run install:all
```

Or manually:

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

### 3. Set Up MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new project and cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/course_planner`)

### 4. Set Up Razorpay

1. Go to [Razorpay](https://razorpay.com/)
2. Create an account and verify
3. Go to Settings → API Keys
4. Copy your **Key ID** and **Key Secret**

### 5. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Go to Project Settings
4. Create a service account and download the JSON key
5. Also get your Web SDK configuration

### 6. Configure Backend Environment Variables

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add:

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/course_planner

# JWT
JWT_SECRET=your_secure_random_secret_key_min_32_chars
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your_secure_random_refresh_secret
REFRESH_TOKEN_EXPIRE=30d

# Email (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_gmail@gmail.com
SMTP_PASS=your_app_specific_password

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Firebase
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY=your_firebase_private_key_from_service_account
FIREBASE_CLIENT_EMAIL=your_firebase_client_email

# URLs
CLIENT_URL=http://localhost:3000
API_BASE_URL=http://localhost:5000/api
```

### 7. Configure Frontend Environment Variables

```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env` and add:

```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id_from_above

# Firebase Web Config (from Firebase Console)
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_firebase_app_id
```

## How to Get Gmail App Password

1. Enable 2-Factor Authentication on your Google Account
2. Go to [Google Account Security](https://myaccount.google.com/security)
3. Look for "App passwords" (only visible if 2FA is enabled)
4. Select "Mail" and "Windows Computer"
5. Copy the generated 16-character password
6. Use this in `SMTP_PASS` in `.env`

## Running the Application

### Option 1: Run Both Frontend and Backend Together

```bash
npm run dev
```

This will start:
- Backend on: `http://localhost:5000`
- Frontend on: `http://localhost:3000`

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Accessing the Application

- **Frontend URL**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
- **API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

## Testing with Sample Users

### Create Test Accounts

1. Go to [http://localhost:3000/register](http://localhost:3000/register)
2. Create accounts with:
   - **Student Account**:
     - Email: student@example.com
     - Password: password123
     - Role: Student

   - **Instructor Account**:
     - Email: instructor@example.com
     - Password: password123
     - Role: Instructor

## Common Issues & Solutions

### Issue: MongoDB Connection Failed
**Solution**: 
- Check your connection string
- Ensure IP address is whitelisted in MongoDB Atlas
- Verify network connection

### Issue: "Cannot find module" error
**Solution**: 
- Run `npm install` in the affected directory
- Delete `node_modules` and `package-lock.json`, then reinstall

### Issue: Port 5000 or 3000 already in use
**Solution**: 
```bash
# Find and kill process on port 5000 (Linux/Mac)
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: Environment variables not loading
**Solution**: 
- Ensure `.env` file is in the correct directory
- Restart the development server
- Check for typos in variable names

## Development Tips

### Using VS Code

1. **Install recommended extensions**:
   - ESLint
   - Prettier
   - MongoDB for VS Code
   - Thunder Client (for API testing)

2. **Use integrated terminal** (Ctrl + `)

3. **Set breakpoints** and use the debugger:
   - Click line number to set breakpoint
   - Press F5 to start debugging

### API Testing

Use Thunder Client (VS Code extension) or Postman:

1. **Get Auth Token**:
   - POST: `http://localhost:5000/api/auth/login`
   - Body: `{ "email": "student@example.com", "password": "password123" }`

2. **Use Token**:
   - Add header: `Authorization: Bearer <token>`
   - Make requests to protected endpoints

### Database Management

- Use MongoDB Atlas web interface
- Or use MongoDB Compass (desktop app)
- Connect with your MongoDB URI

## Building for Production

### Backend

```bash
cd backend
npm start
```

### Frontend

```bash
cd frontend
npm run build
```

Deployment options:
- **Backend**: Heroku, Railway, DigitalOcean
- **Frontend**: Vercel, Netlify, GitHub Pages

## Next Steps

1. **Explore the code** in both frontend and backend
2. **Read the main README.md** for detailed documentation
3. **Check the API endpoints** in README.md
4. **Customize** the project for your needs
5. **Add more features** as required

## Support

If you encounter any issues:

1. Check the error message carefully
2. Review the relevant section in README.md
3. Check the GitHub issues
4. Create a new issue with:
   - Clear description
   - Steps to reproduce
   - Error messages/logs
   - Your environment details

## Learning Resources

- [Node.js & Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Razorpay Integration Guide](https://razorpay.com/docs/)
- [Firebase Documentation](https://firebase.google.com/docs)

---

**Happy Coding! 🎉**

For more information, see [README.md](../README.md)

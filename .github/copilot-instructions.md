# GitHub Copilot Instructions for Course Planner LMS

## Project Overview
This is a full-stack Online Course Planner LMS application built with:
- **Frontend**: React.js with Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Payments**: Razorpay
- **Notifications**: Firebase FCM

## Project Structure

### Backend (`/backend`)
- `/src/models` - MongoDB schemas (User, Course, Lesson, Enrollment, Payment, etc.)
- `/src/controllers` - Request handlers for each feature
- `/src/routes` - API route definitions
- `/src/middleware` - Authentication, validation, error handling, rate limiting
- `/src/services` - Business logic (auth, payments, notifications, emails, courses)
- `/src/config` - Database and configuration files
- `/src/utils` - Helper functions
- `/uploads` - File storage directory

### Frontend (`/frontend`)
- `/src/pages` - Full page components (Login, Register, Courses, Dashboard, etc.)
- `/src/components` - Reusable React components
- `/src/services` - API client services
- `/src/context` - React Context for state management (Auth, Notifications)
- `/src/hooks` - Custom React hooks
- `/src/utils` - Utility functions
- `/src/styles` - CSS and Tailwind configuration
- `/public` - Static files

## Key Technologies
- **Frontend**: React 18, React Router v6, Tailwind CSS, Axios, Context API
- **Backend**: Express.js, MongoDB/Mongoose, JWT, Razorpay SDK, Firebase Admin SDK
- **Development**: Nodemon (backend), React Scripts (frontend)

## API Endpoints Summary

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/verify-email/:token`
- POST `/api/auth/forgot-password`
- POST `/api/auth/reset-password/:token`
- GET `/api/auth/profile` (protected)
- PUT `/api/auth/profile` (protected)

### Courses
- GET `/api/courses` (public)
- GET `/api/courses/:id` (public)
- POST `/api/courses` (instructor only)
- PUT `/api/courses/:id` (instructor only)
- DELETE `/api/courses/:id` (instructor only)
- POST `/api/courses/:id/publish` (instructor only)
- GET `/api/courses/instructor/my-courses` (instructor only)

### Enrollments
- POST `/api/enrollments` (protected)
- GET `/api/enrollments` (protected)
- GET `/api/enrollments/:enrollmentId` (protected)
- POST `/api/enrollments/mark-complete` (protected)
- DELETE `/api/enrollments/:enrollmentId` (protected)

### Payments
- POST `/api/payments/create-order` (protected)
- POST `/api/payments/verify` (protected)
- GET `/api/payments/history` (protected)
- POST `/api/payments/refund` (protected)

### Notifications
- GET `/api/notifications` (protected)
- PUT `/api/notifications/:notificationId/read` (protected)
- DELETE `/api/notifications/:notificationId` (protected)

## Installation

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your credentials
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Update .env with your credentials
npm start
```

## Database Models

1. **User** - Students, Instructors, Admins with authentication
2. **Course** - Course information with metadata
3. **Section** - Course sections grouping lessons
4. **Lesson** - Individual lessons with video/content
5. **Enrollment** - Student-Course relationship with progress
6. **Payment** - Payment transactions via Razorpay
7. **Review** - Course reviews from students
8. **Assignment** - Course assignments with submissions
9. **Quiz** - Course quizzes with questions
10. **Certificate** - Certificates for completed courses
11. **Notification** - User notifications

## Middleware

- `auth.js` - JWT authentication and role-based authorization
- `errorHandler.js` - Global error handling
- `validation.js` - Input validation with express-validator
- `rateLimiter.js` - Rate limiting to prevent abuse

## Security Features
- JWT token-based authentication
- Bcryptjs password hashing
- Role-based access control
- Rate limiting on sensitive endpoints
- CORS protection
- Helmet.js for security headers
- Input validation on all endpoints

## Common Development Tasks

### Add a New API Endpoint
1. Create model (if needed) in `/backend/src/models`
2. Create controller function in `/backend/src/controllers`
3. Create route in `/backend/src/routes`
4. Add service logic if complex in `/backend/src/services`
5. Create frontend service in `/frontend/src/services`
6. Create component/page in `/frontend/src/pages` or `/frontend/src/components`

### Add Authentication to a Route
Use the `protect` middleware from `/backend/src/middleware/auth.js`
Example:
```javascript
router.get('/profile', protect, authController.getProfile);
```

### Add Role-Based Access
Use the `authorize` middleware after `protect`:
```javascript
router.post('/', protect, authorize('instructor'), courseController.createCourse);
```

### Connect Frontend to Backend
Use the API client from `/frontend/src/services/apiClient.js`
Example in any service:
```javascript
const response = await apiClient.get('/endpoint');
```

## Environment Variables

### Backend
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` - Razorpay credentials
- `FIREBASE_*` - Firebase credentials
- `SMTP_*` - Email service credentials

### Frontend
- `REACT_APP_API_BASE_URL` - Backend API URL
- `REACT_APP_FIREBASE_*` - Firebase config
- `REACT_APP_RAZORPAY_KEY_ID` - Razorpay public key

## Testing & Debugging
- Use Postman/Thunder Client for API testing
- Enable debug logs in backend with `NODE_ENV=development`
- Use React Developer Tools browser extension
- Check browser console for frontend errors

## Performance Optimization
- Implement pagination for large lists
- Use lazy loading for images
- Cache frequently accessed data
- Optimize database queries with indexing
- Use CDN for static assets

## Next Steps / TODOs
- [ ] Implement video streaming with HLS/DASH
- [ ] Add real-time notifications with Socket.io
- [ ] Implement course analytics dashboard
- [ ] Add automated tests (Jest, Supertest)
- [ ] Implement search with Elasticsearch
- [ ] Add course recommendations engine
- [ ] Implement group discussions/forums
- [ ] Add mobile app (React Native)
- [ ] Implement course certificates with blockchain

---
**Last Updated**: 2024
**Maintainer**: Development Team

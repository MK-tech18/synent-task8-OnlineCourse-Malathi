# Course Planner LMS

A comprehensive Online Learning Management System built with modern web technologies.

## Tech Stack

### Frontend
- **React 18.2** - UI Library
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Zustand/Context API** - State Management
- **Axios** - HTTP Client
- **Firebase** - Push Notifications

### Backend
- **Node.js + Express.js** - Server Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Razorpay** - Payment Gateway
- **Firebase FCM** - Push Notifications
- **Nodemailer** - Email Service

## Project Structure

```
course_planner/
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB Models
│   │   ├── controllers/     # Request Handlers
│   │   ├── routes/          # API Routes
│   │   ├── middleware/      # Custom Middleware
│   │   ├── services/        # Business Logic
│   │   ├── config/          # Configuration
│   │   ├── utils/           # Utility Functions
│   │   └── server.js        # Entry Point
│   ├── uploads/             # File Storage
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable Components
│   │   ├── pages/           # Page Components
│   │   ├── services/        # API Services
│   │   ├── context/         # Context/State
│   │   ├── hooks/           # Custom Hooks
│   │   ├── styles/          # CSS Files
│   │   ├── utils/           # Utility Functions
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── .env.example
│   ├── tailwind.config.js
│   └── .gitignore
├── .github/
│   └── copilot-instructions.md
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas Account
- Razorpay Account
- Firebase Project

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your credentials**
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/course_planner
   JWT_SECRET=your_jwt_secret_key
   RAZORPAY_KEY_ID=your_razorpay_key
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   ```

5. **Start the server**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your credentials**
   ```
   REACT_APP_API_BASE_URL=http://localhost:5000/api
   REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

## Database Schema

### User
- firstName, lastName, email, phone
- password (hashed), profileImage
- role (student/instructor/admin)
- bio, specialization, isVerified
- enrolledCourses, createdCourses
- socialLinks

### Course
- title, description, category
- instructor (Reference), price
- duration, level, language
- sections, students, reviews
- rating, enrollments, isPublished
- tags, prerequisites, learningOutcomes

### Enrollment
- student (Reference), course (Reference)
- payment (Reference), status
- progress, completedLessons
- certificateIssued, completionDate

### Payment
- student, course, amount, currency
- paymentMethod, razorpayOrderId
- razorpayPaymentId, status
- transactionId, receipt

### Section
- title, description
- course (Reference), lessons (References)
- order

### Lesson
- title, description
- section (Reference), course (Reference)
- videoUrl, videoDuration
- resources, content, order
- isPreview

### Review
- student, course
- rating, title, comment
- helpful, isVerifiedPurchase

### Assignment
- title, description, course
- lesson (Reference), dueDate
- totalPoints, submissions

### Quiz
- title, description, course
- lesson (Reference), questions
- totalPoints, passingScore, duration
- attempts, isPublished

### Certificate
- student, course
- certificateNumber, issueDate
- certificateUrl, grade

### Notification
- recipient, title, message
- type, relatedId, isRead
- readAt

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify-email/:token` - Verify email
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password
- `POST /api/auth/refresh-token` - Refresh access token
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/logout` - Logout

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course (instructor)
- `PUT /api/courses/:id` - Update course (instructor)
- `DELETE /api/courses/:id` - Delete course (instructor)
- `POST /api/courses/:id/publish` - Publish course
- `GET /api/courses/instructor/my-courses` - Get instructor's courses

### Enrollments
- `POST /api/enrollments` - Enroll in course
- `GET /api/enrollments` - Get user enrollments
- `GET /api/enrollments/:id` - Get enrollment details
- `POST /api/enrollments/mark-complete` - Mark lesson complete
- `DELETE /api/enrollments/:id` - Cancel enrollment

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/history` - Get payment history
- `POST /api/payments/refund` - Request refund

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

## Features

### User Roles
1. **Student**
   - Browse and enroll in courses
   - Track learning progress
   - Complete assignments and quizzes
   - Download certificates
   - Leave reviews

2. **Instructor**
   - Create and manage courses
   - Upload video content
   - Create assignments and quizzes
   - Review student submissions
   - Monitor student progress

3. **Admin**
   - Manage all users
   - Monitor platform activity
   - Handle disputes
   - View analytics

### Key Features
- Email verification
- Password reset
- Course filtering & search
- Progress tracking
- Payment processing with Razorpay
- Certificate generation
- Push notifications with Firebase FCM
- Rate limiting & security
- File uploads
- Email notifications

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRE=30d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY=your_firebase_private_key
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
CLIENT_URL=http://localhost:3000
API_BASE_URL=http://localhost:5000/api
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
```

### Frontend (.env)
```
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_firebase_app_id
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## Development Commands

### Backend
```bash
npm run dev      # Start development server with nodemon
npm test         # Run tests
npm start        # Start production server
```

### Frontend
```bash
npm start        # Start development server
npm build        # Build for production
npm test         # Run tests
```

## Deployment

### Backend Deployment (Heroku/Railway)
1. Set environment variables on hosting platform
2. Push code to repository
3. Connect and deploy

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Connect repository to Vercel/Netlify
3. Set environment variables
4. Deploy

## Security Features
- JWT-based authentication
- Password hashing with bcryptjs
- Rate limiting on API endpoints
- CORS protection
- Environment variable management
- Input validation & sanitization
- Helmet.js for HTTP headers
- HTTPS enforcement

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Open a Pull Request

## License
ISC License

## Support
For issues and support, please create an issue in the repository.

## Author
Course Planner Team

---

**Happy Learning! 🚀**

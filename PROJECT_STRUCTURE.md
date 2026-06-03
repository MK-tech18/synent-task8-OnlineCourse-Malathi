# Project Structure Overview

## Complete Directory Tree

```
course_planner/
│
├── backend/                           # Node.js + Express Backend
│   ├── src/
│   │   ├── models/                   # MongoDB Schemas
│   │   │   ├── User.js              # User model (Student, Instructor, Admin)
│   │   │   ├── Course.js            # Course model
│   │   │   ├── Section.js           # Course sections
│   │   │   ├── Lesson.js            # Individual lessons
│   │   │   ├── Enrollment.js        # Student enrollments
│   │   │   ├── Payment.js           # Payment transactions
│   │   │   ├── Review.js            # Course reviews
│   │   │   ├── Assignment.js        # Course assignments
│   │   │   ├── Quiz.js              # Course quizzes
│   │   │   ├── Certificate.js       # Course certificates
│   │   │   └── Notification.js      # User notifications
│   │   │
│   │   ├── controllers/             # Request handlers
│   │   │   ├── authController.js    # Auth operations
│   │   │   ├── courseController.js  # Course CRUD
│   │   │   ├── enrollmentController.js
│   │   │   ├── paymentController.js
│   │   │   ├── notificationController.js
│   │   │   ├── sectionController.js
│   │   │   └── lessonController.js
│   │   │
│   │   ├── routes/                  # API route definitions
│   │   │   ├── authRoutes.js
│   │   │   ├── courseRoutes.js
│   │   │   ├── enrollmentRoutes.js
│   │   │   ├── paymentRoutes.js
│   │   │   ├── notificationRoutes.js
│   │   │   └── contentRoutes.js
│   │   │
│   │   ├── middleware/              # Custom middleware
│   │   │   ├── auth.js              # JWT authentication
│   │   │   ├── errorHandler.js      # Error handling
│   │   │   ├── validation.js        # Input validation
│   │   │   └── rateLimiter.js       # Rate limiting
│   │   │
│   │   ├── services/                # Business logic
│   │   │   ├── authService.js       # Auth logic
│   │   │   ├── courseService.js     # Course logic
│   │   │   ├── paymentService.js    # Payment logic
│   │   │   ├── notificationService.js
│   │   │   └── emailService.js      # Email notifications
│   │   │
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   │
│   │   ├── utils/
│   │   │   └── helpers.js           # Utility functions
│   │   │
│   │   └── server.js                # Express app entry point
│   │
│   ├── uploads/                     # File storage
│   ├── package.json
│   ├── .env.example                 # Environment template
│   └── .gitignore
│
├── frontend/                          # React Frontend
│   ├── public/
│   │   └── index.html               # HTML template
│   │
│   ├── src/
│   │   ├── pages/                   # Full page components
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── CoursesPage.js
│   │   │   ├── CourseDetailPage.js
│   │   │   └── DashboardPage.js
│   │   │
│   │   ├── components/              # Reusable components
│   │   │   ├── Header.js
│   │   │   ├── Footer.js
│   │   │   ├── Navigation.js
│   │   │   ├── CourseCard.js
│   │   │   ├── ProgressBar.js
│   │   │   └── Modal.js
│   │   │
│   │   ├── services/                # API client services
│   │   │   ├── apiClient.js         # Axios instance
│   │   │   ├── authService.js
│   │   │   ├── courseService.js
│   │   │   ├── enrollmentService.js
│   │   │   ├── paymentService.js
│   │   │   └── notificationService.js
│   │   │
│   │   ├── context/                 # State management
│   │   │   ├── AuthContext.js       # Auth state
│   │   │   └── NotificationContext.js
│   │   │
│   │   ├── hooks/                   # Custom React hooks
│   │   │   ├── useFetch.js
│   │   │   ├── useAuth.js
│   │   │   └── useNotification.js
│   │   │
│   │   ├── utils/                   # Utility functions
│   │   │   ├── constants.js
│   │   │   ├── validators.js
│   │   │   └── formatters.js
│   │   │
│   │   ├── styles/
│   │   │   ├── index.css           # Global styles
│   │   │   └── tailwind.config.js  # Tailwind config
│   │   │
│   │   ├── App.js                   # Main App component
│   │   └── index.js                 # React entry point
│   │
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   └── tailwind.config.js
│
├── .github/
│   └── copilot-instructions.md      # Copilot instructions
│
├── .vscode/
│   ├── settings.json               # VS Code settings
│   ├── launch.json                 # Debug config
│   ├── tasks.json                  # Build tasks
│   └── extensions.json             # Recommended extensions
│
├── package.json                     # Root package.json
├── .gitignore
├── README.md                        # Main documentation
├── INSTALLATION.md                  # Installation guide
├── API_DOCUMENTATION.md             # API reference
└── PROJECT_STRUCTURE.md             # This file

```

## Directory Descriptions

### Backend Structure

#### `/models` - Database Schemas
- Defines MongoDB schema structures for all entities
- Includes validations and relationships
- Pre/post hooks for data processing

#### `/controllers` - Request Handlers
- Handles HTTP requests and responses
- Calls services for business logic
- Validates inputs and formats outputs

#### `/routes` - API Route Definitions
- Maps HTTP methods to controller functions
- Applies middleware (auth, validation, rate limiting)
- Groups related endpoints

#### `/middleware` - Custom Middleware
- **auth.js**: JWT verification, role authorization
- **errorHandler.js**: Global error handling
- **validation.js**: Input validation with express-validator
- **rateLimiter.js**: Rate limiting for abuse prevention

#### `/services` - Business Logic
- Contains core logic away from controllers
- Database operations (CRUD)
- External service integrations (Razorpay, Firebase, Email)
- Data transformation and validation

#### `/config` - Configuration
- Database connections
- Environment variable loading
- Third-party service initialization

#### `/utils` - Utility Functions
- Helper functions used across the app
- Token generation, error responses, pagination

### Frontend Structure

#### `/pages` - Full Page Components
- Complete page-level components
- Map to routes
- Compose multiple smaller components

#### `/components` - Reusable Components
- Small, focused, reusable React components
- Props-based configuration
- No direct API calls (pass data via props)

#### `/services` - API Client Services
- API endpoint methods
- HTTP client configuration
- Request/response interceptors
- Token management

#### `/context` - State Management
- React Context for global state
- Reducers for state updates
- Providers for component tree

#### `/hooks` - Custom React Hooks
- Custom hooks for reusable logic
- Data fetching hooks
- Form handling hooks

#### `/utils` - Utility Functions
- Date/time formatting
- Validation functions
- Constants and enums
- Helper functions

#### `/styles` - Styling
- Global CSS
- Tailwind configuration
- Component-specific styles

## Key Files

### Backend Entry Point
```
backend/src/server.js
├── Loads environment variables
├── Connects to database
├── Initializes Express app
├── Sets up middleware
├── Registers routes
└── Starts server on PORT
```

### Frontend Entry Point
```
frontend/src/index.js
└── frontend/src/App.js
    ├── Router setup
    ├── Provider setup (Auth, Notifications)
    ├── Route definitions
    └── Component rendering
```

## Models Relationships

```
User
├── enrolledCourses → Course[]
├── createdCourses → Course[] (if instructor)
├── enrollments → Enrollment[]
├── payments → Payment[]
├── reviews → Review[]
└── notifications → Notification[]

Course
├── instructor → User
├── sections → Section[]
├── students → User[]
├── enrollments → Enrollment[]
├── reviews → Review[]
├── assignments → Assignment[]
├── quizzes → Quiz[]
└── certificates → Certificate[]

Enrollment
├── student → User
├── course → Course
├── payment → Payment
└── completedLessons → Lesson[]

Section
├── course → Course
└── lessons → Lesson[]

Lesson
├── section → Section
├── course → Course
└── enrollments → Enrollment[]
```

## API Route Structure

```
/api/
├── /auth
│   ├── POST /register
│   ├── POST /login
│   ├── GET /verify-email/:token
│   ├── POST /forgot-password
│   ├── POST /reset-password/:token
│   ├── GET /profile
│   ├── PUT /profile
│   └── POST /logout

├── /courses
│   ├── GET / (all courses)
│   ├── GET /:id (single course)
│   ├── POST / (create)
│   ├── PUT /:id (update)
│   ├── DELETE /:id (delete)
│   ├── POST /:id/publish
│   └── GET /instructor/my-courses

├── /enrollments
│   ├── POST / (enroll)
│   ├── GET / (get enrollments)
│   ├── GET /:id (get details)
│   ├── POST /mark-complete
│   └── DELETE /:id (cancel)

├── /payments
│   ├── POST /create-order
│   ├── POST /verify
│   ├── GET /history
│   └── POST /refund

└── /notifications
    ├── GET / (get notifications)
    ├── PUT /:id/read (mark as read)
    ├── PUT /read-all (mark all as read)
    ├── DELETE /:id (delete)
    └── DELETE / (delete all)
```

## Frontend Route Structure

```
/
├── / → Dashboard (protected)
├── /login → LoginPage
├── /register → RegisterPage
├── /courses → CoursesPage
├── /courses/:id → CourseDetailPage
├── /dashboard → DashboardPage (protected)
└── /* → 404 or Redirect
```

## Dependencies Overview

### Backend Dependencies
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **multer** - File uploads
- **nodemailer** - Email service
- **razorpay** - Payment gateway SDK
- **firebase-admin** - Firebase notifications
- **express-validator** - Input validation
- **helmet** - Security headers
- **express-rate-limit** - Rate limiting
- **cors** - CORS middleware
- **dotenv** - Environment variables

### Frontend Dependencies
- **react** - UI library
- **react-router-dom** - Routing
- **axios** - HTTP client
- **tailwindcss** - CSS framework
- **react-icons** - Icon library
- **react-toastify** - Toast notifications
- **react-hook-form** - Form management
- **firebase** - Notifications
- **recharts** - Data visualization
- **date-fns** - Date utilities

---

For more information, see:
- [README.md](README.md) - Project overview
- [INSTALLATION.md](INSTALLATION.md) - Setup instructions
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference

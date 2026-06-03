# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format
All responses are in JSON format:
```json
{
  "success": true/false,
  "message": "Response message",
  "data": {}
}
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "password": "password123",
  "role": "student"
}
```

**Response:** 201
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token",
  "refreshToken": "refresh_token",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### 2. Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** 200
```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "jwt_token",
  "refreshToken": "refresh_token",
  "user": {}
}
```

### 3. Verify Email
**GET** `/auth/verify-email/:token`

### 4. Forgot Password
**POST** `/auth/forgot-password`

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

### 5. Reset Password
**POST** `/auth/reset-password/:token`

**Request Body:**
```json
{
  "newPassword": "newpassword123"
}
```

### 6. Get Profile
**GET** `/auth/profile` (Protected)

### 7. Update Profile
**PUT** `/auth/profile` (Protected)

**Request Body:**
```json
{
  "firstName": "Jane",
  "bio": "Software Developer",
  "specialization": "Web Development"
}
```

---

## Course Endpoints

### 1. Get All Courses
**GET** `/courses?category=Programming&level=Beginner&search=React&page=1&limit=10`

**Query Parameters:**
- `category` - Filter by category
- `level` - Filter by level (Beginner, Intermediate, Advanced)
- `search` - Search by title or description
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Response:** 200
```json
{
  "success": true,
  "courses": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

### 2. Get Course Details
**GET** `/courses/:courseId`

### 3. Create Course
**POST** `/courses` (Protected - Instructor Only)

**Request Body:**
```json
{
  "title": "React Basics",
  "description": "Learn React from scratch",
  "category": "Programming",
  "price": 99,
  "duration": 20,
  "level": "Beginner",
  "language": "English",
  "tags": ["react", "javascript"],
  "prerequisites": [],
  "learningOutcomes": ["Learn React", "Build apps"]
}
```

### 4. Update Course
**PUT** `/courses/:courseId` (Protected - Instructor Only)

### 5. Delete Course
**DELETE** `/courses/:courseId` (Protected - Instructor Only)

### 6. Publish Course
**POST** `/courses/:courseId/publish` (Protected - Instructor Only)

### 7. Get Instructor's Courses
**GET** `/courses/instructor/my-courses` (Protected - Instructor Only)

---

## Enrollment Endpoints

### 1. Enroll in Course
**POST** `/enrollments` (Protected)

**Request Body:**
```json
{
  "courseId": "course_id"
}
```

### 2. Get User Enrollments
**GET** `/enrollments` (Protected)

### 3. Get Enrollment Details
**GET** `/enrollments/:enrollmentId` (Protected)

### 4. Mark Lesson Complete
**POST** `/enrollments/mark-complete` (Protected)

**Request Body:**
```json
{
  "enrollmentId": "enrollment_id",
  "lessonId": "lesson_id"
}
```

### 5. Cancel Enrollment
**DELETE** `/enrollments/:enrollmentId` (Protected)

---

## Payment Endpoints

### 1. Create Payment Order
**POST** `/payments/create-order` (Protected)

**Request Body:**
```json
{
  "courseId": "course_id",
  "amount": 99
}
```

**Response:** 201
```json
{
  "success": true,
  "data": {
    "orderId": "razorpay_order_id",
    "amount": 9900,
    "paymentId": "payment_document_id"
  }
}
```

### 2. Verify Payment
**POST** `/payments/verify` (Protected)

**Request Body:**
```json
{
  "razorpay_order_id": "order_id",
  "razorpay_payment_id": "payment_id",
  "razorpay_signature": "signature",
  "paymentId": "payment_document_id"
}
```

### 3. Get Payment History
**GET** `/payments/history` (Protected)

### 4. Request Refund
**POST** `/payments/refund` (Protected)

**Request Body:**
```json
{
  "paymentId": "payment_id"
}
```

---

## Notification Endpoints

### 1. Get Notifications
**GET** `/notifications?page=1&limit=20` (Protected)

### 2. Mark as Read
**PUT** `/notifications/:notificationId/read` (Protected)

### 3. Mark All as Read
**PUT** `/notifications/read-all` (Protected)

### 4. Delete Notification
**DELETE** `/notifications/:notificationId` (Protected)

### 5. Delete All Notifications
**DELETE** `/notifications` (Protected)

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid input data",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Forbidden access"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Rate Limits

- **General API**: 100 requests per 15 minutes
- **Authentication**: 5 login attempts per 15 minutes
- **File Upload**: 20 uploads per hour

---

## Status Codes

- **200** - OK
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **429** - Too Many Requests
- **500** - Internal Server Error

---

## Examples

### Example 1: User Registration and Login

**Step 1: Register**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "password": "password123",
    "role": "student"
  }'
```

**Step 2: Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Example 2: Get Courses and Enroll

**Step 1: Get Courses**
```bash
curl -X GET "http://localhost:5000/api/courses?category=Programming&limit=10"
```

**Step 2: Enroll in Course**
```bash
curl -X POST http://localhost:5000/api/enrollments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "courseId": "course_id"
  }'
```

### Example 3: Process Payment

**Step 1: Create Order**
```bash
curl -X POST http://localhost:5000/api/payments/create-order \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "courseId": "course_id",
    "amount": 99
  }'
```

**Step 2: Verify Payment** (After Razorpay payment)
```bash
curl -X POST http://localhost:5000/api/payments/verify \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "razorpay_order_id": "order_id",
    "razorpay_payment_id": "payment_id",
    "razorpay_signature": "signature",
    "paymentId": "payment_document_id"
  }'
```

---

For more information, refer to the main [README.md](../README.md)

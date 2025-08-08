# CS Academy API Documentation

## Overview
CS Academy is a comprehensive learning management system with a robust API that handles authentication, course management, enrollments, and administrative functions. This documentation explains all API endpoints in simple terms.

## Table of Contents
1. [Authentication APIs](#authentication-apis)
2. [Course Management APIs](#course-management-apis)
3. [Enrollment APIs](#enrollment-apis)
4. [Admin APIs](#admin-apis)
5. [API Response Format](#api-response-format)
6. [Error Handling](#error-handling)

---

## Authentication APIs

### 1. Sign Up (`POST /api/auth/signup`)
**Purpose**: Creates a new user account

**What it does**: 
- Creates a new user account with email and password
- Sets up a user profile with name and role
- Sends email verification link

**Required Information**:
- `email`: User's email address
- `password`: User's password (minimum 6 characters)
- `full_name`: User's full name
- `role`: Optional, defaults to 'student' (can be 'student', 'instructor', 'admin')

**Example Request**:
```json
{
  "email": "john@example.com",
  "password": "securepass123",
  "full_name": "John Doe",
  "role": "student"
}
```

**Success Response**:
```json
{
  "success": true,
  "message": "Welcome to CS Academy! 🚀",
  "details": "Your account has been created successfully...",
  "user": {
    "id": "user-id",
    "email": "john@example.com",
    "full_name": "John Doe",
    "role": "student"
  },
  "next_steps": [
    "Check your email for a verification link",
    "Click the verification link to activate your account",
    "Sign in and start your learning journey"
  ]
}
```

**Common Errors**:
- Missing required fields (email, password, full_name)
- Account already exists
- Invalid email format
- Weak password

---

### 2. Sign In (`POST /api/auth/signin`)
**Purpose**: Logs in an existing user

**What it does**:
- Verifies user credentials
- Creates a session for the user
- Returns user profile information

**Required Information**:
- `email`: User's email address
- `password`: User's password

**Example Request**:
```json
{
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Success Response**:
```json
{
  "success": true,
  "message": "Welcome Back! 🎉",
  "details": "You have successfully signed in to your account.",
  "user": {
    "id": "user-id",
    "email": "john@example.com"
  },
  "profile": {
    "full_name": "John Doe",
    "role": "student",
    "bio": "Learning enthusiast"
  },
  "session": {
    "access_token": "...",
    "expires_at": "..."
  }
}
```

**Common Errors**:
- Invalid login credentials
- Email not verified
- Too many login attempts

---

### 3. Sign Out (`POST /api/auth/signout`)
**Purpose**: Logs out the current user

**What it does**:
- Ends the user's session
- Clears authentication tokens

**No request body required**

---

## Course Management APIs

### 1. Get All Courses (`GET /api/courses`)
**Purpose**: Retrieves a list of available courses

**What it does**:
- Fetches all published courses
- Supports filtering by category, level, instructor, etc.
- Returns course information with instructor details

**Optional Filters** (as URL parameters):
- `category`: Filter by course category (e.g., "programming", "design")
- `level`: Filter by difficulty ("beginner", "intermediate", "advanced")
- `instructor`: Filter by instructor ID
- `featured`: Show only featured courses (`true`/`false`)
- `search`: Search in course titles and descriptions
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter
- `limit`: Maximum number of courses to return

**Example Request**:
```
GET /api/courses?category=programming&level=beginner&limit=10
```

**Success Response**:
```json
{
  "success": true,
  "courses": [
    {
      "id": "course-id",
      "title": "Introduction to JavaScript",
      "description": "Learn JavaScript from scratch...",
      "category": "programming",
      "level": "beginner",
      "price": 49.99,
      "duration_weeks": 8,
      "thumbnail_url": "https://...",
      "is_featured": true,
      "instructor": {
        "id": "instructor-id",
        "full_name": "Jane Smith",
        "avatar_url": "https://...",
        "bio": "Senior Developer with 10+ years experience"
      },
      "enrollments": {
        "count": 150
      }
    }
  ],
  "message": "Found 10 amazing courses for you! 📚",
  "total_count": 10,
  "applied_filters": {
    "category": "programming",
    "level": "beginner"
  }
}
```

---

### 2. Get Single Course (`GET /api/courses/[id]`)
**Purpose**: Gets detailed information about a specific course

**What it does**:
- Fetches complete course details including lessons, reviews, and instructor info
- Only returns published courses

**URL Parameter**:
- `id`: The course ID

**Example Request**:
```
GET /api/courses/abc123
```

**Success Response**:
```json
{
  "course": {
    "id": "abc123",
    "title": "Advanced React Development",
    "description": "Master advanced React concepts...",
    "category": "programming",
    "level": "advanced",
    "price": 99.99,
    "duration_weeks": 12,
    "instructor": {
      "id": "instructor-id",
      "full_name": "John Expert",
      "avatar_url": "https://...",
      "bio": "React core team member",
      "expertise": ["React", "JavaScript", "Node.js"]
    },
    "lessons": [
      {
        "id": "lesson-1",
        "title": "Advanced Hooks",
        "description": "Deep dive into React hooks...",
        "order_index": 1,
        "duration_minutes": 45,
        "is_preview": true
      }
    ],
    "reviews": [
      {
        "id": "review-1",
        "rating": 5,
        "comment": "Excellent course!",
        "created_at": "2024-01-15T10:30:00Z",
        "student": {
          "full_name": "Student Name",
          "avatar_url": "https://..."
        }
      }
    ],
    "enrollments": {
      "count": 45
    }
  }
}
```

---

### 3. Create Course (`POST /api/courses`)
**Purpose**: Creates a new course (instructors only)

**What it does**:
- Creates a new course by an authenticated instructor
- Course starts as unpublished (draft)

**Required Information**:
- `title`: Course title
- `description`: Course description
- `category`: Course category
- `level`: Difficulty level ("beginner", "intermediate", "advanced")

**Optional Information**:
- `price`: Course price (defaults to 0)
- `duration_weeks`: Course duration (defaults to 1)
- `thumbnail_url`: Course image URL
- `is_featured`: Whether course is featured (defaults to false)
- `syllabus`: Array of course topics
- `requirements`: Array of prerequisites

**Example Request**:
```json
{
  "title": "Python for Beginners",
  "description": "Learn Python programming from scratch",
  "category": "programming",
  "level": "beginner",
  "price": 39.99,
  "duration_weeks": 6,
  "syllabus": ["Variables", "Functions", "Classes"],
  "requirements": ["Basic computer skills"]
}
```

---

### 4. Update Course (`PUT /api/courses/[id]`)
**Purpose**: Updates an existing course (course owner only)

**What it does**:
- Updates course information
- Only the course instructor can modify their course

---

### 5. Delete Course (`DELETE /api/courses/[id]`)
**Purpose**: Deletes a course (course owner only)

**What it does**:
- Permanently removes a course
- Only the course instructor can delete their course

---

## Enrollment APIs

### 1. Enroll in Course (`POST /api/enrollments`)
**Purpose**: Enrolls a student in a course

**What it does**:
- Creates an enrollment record for the user
- Checks if user is already enrolled
- Validates course availability

**Required Information**:
- `course_id`: ID of the course to enroll in

**Example Request**:
```json
{
  "course_id": "course-abc123"
}
```

**Success Response**:
```json
{
  "success": true,
  "enrollment": {
    "id": "enrollment-id",
    "course_id": "course-abc123",
    "student_id": "user-id",
    "status": "active",
    "enrolled_at": "2024-01-15T10:30:00Z",
    "progress": 0
  },
  "message": "Welcome to the Course! 🎓",
  "details": "You've successfully enrolled! Your learning journey starts now!",
  "next_steps": [
    "Access your course materials",
    "Join the course community",
    "Start your first lesson",
    "Track your progress"
  ]
}
```

**Common Errors**:
- Already enrolled in course
- Course not available
- Course not found

---

### 2. Get User Enrollments (`GET /api/enrollments`)
**Purpose**: Gets all courses a user is enrolled in

**What it does**:
- Fetches user's enrollment history
- Shows course progress and status
- Can filter by enrollment status

**Optional Filters**:
- `status`: Filter by enrollment status ("active", "completed", "paused")

**Example Request**:
```
GET /api/enrollments?status=active
```

**Success Response**:
```json
{
  "success": true,
  "enrollments": [
    {
      "id": "enrollment-id",
      "status": "active",
      "progress": 65,
      "enrolled_at": "2024-01-15T10:30:00Z",
      "course": {
        "id": "course-id",
        "title": "JavaScript Fundamentals",
        "thumbnail_url": "https://...",
        "instructor": {
          "full_name": "Jane Doe"
        }
      }
    }
  ],
  "message": "You're enrolled in 3 amazing courses! 📚",
  "total_count": 3,
  "active_courses": 2
}
```

---

### 3. Update Enrollment (`PUT /api/enrollments/[id]`)
**Purpose**: Updates enrollment status or progress

**What it does**:
- Updates enrollment progress
- Can change enrollment status
- Tracks completion dates

---

## Admin APIs

Admin APIs require administrator privileges and are used for platform management.

### 1. Get All Courses (Admin) (`GET /api/admin/courses`)
**Purpose**: Gets all courses for admin management

**What it does**:
- Fetches all courses (published and unpublished)
- Includes detailed statistics
- Supports advanced filtering

**Filters**:
- `is_published`: Filter by publish status
- `level`: Filter by difficulty level
- `category`: Filter by category
- `instructor_id`: Filter by instructor
- `search`: Search in titles and descriptions

---

### 2. Create Course (Admin) (`POST /api/admin/courses`)
**Purpose**: Creates a course as an administrator

**What it does**:
- Allows admins to create courses for any instructor
- Can set any instructor as course owner
- More flexible than regular course creation

**Required Information**:
- `title`: Course title
- `description`: Course description
- `instructor_id`: ID of the instructor
- `instructor_name`: Name of the instructor
- `duration`: Course duration
- `level`: Difficulty level
- `price`: Course price
- `category`: Course category

---

### 3. Bulk Update Courses (`PUT /api/admin/courses`)
**Purpose**: Updates multiple courses at once

**What it does**:
- Allows bulk publishing/unpublishing of courses
- Efficient for managing many courses

**Required Information**:
- `courseIds`: Array of course IDs to update
- `isPublished`: Whether to publish or unpublish

---

### 4. User Management (`GET/POST/PUT/DELETE /api/admin/users`)
**Purpose**: Manages user accounts

**What it does**:
- Lists all users with filtering
- Creates new user accounts
- Updates user roles and information
- Deactivates user accounts

---

### 5. Instructor Management (`GET/POST/PUT/DELETE /api/admin/instructors`)
**Purpose**: Manages instructor accounts

**What it does**:
- Lists all instructors
- Promotes users to instructor role
- Manages instructor profiles and expertise
- Tracks instructor statistics

---

## API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "User-friendly success message",
  "details": "Additional information about the operation",
  "data": {
    // Response-specific data
  },
  "type": "success"
}
```

### Error Response
```json
{
  "error": "Error Title",
  "message": "User-friendly error message",
  "details": "Additional information about the error",
  "type": "error_type",
  "missing_fields": ["field1", "field2"] // For validation errors
}
```

---

## Error Handling

### Error Types
1. **validation_error**: Missing or invalid input data
2. **authentication_error**: User not signed in
3. **authorization_error**: User lacks required permissions
4. **resource_error**: Requested resource not found
5. **database_error**: Database operation failed
6. **server_error**: Unexpected server issue

### HTTP Status Codes
- **200**: Success
- **201**: Created successfully
- **400**: Bad request (validation error)
- **401**: Unauthorized (authentication required)
- **403**: Forbidden (insufficient permissions)
- **404**: Not found
- **409**: Conflict (e.g., already enrolled)
- **500**: Internal server error

---

## Authentication

Most API endpoints require authentication. Include the session token in your requests:

### Headers
```
Authorization: Bearer <session_token>
Cookie: supabase-auth-token=<token>
```

### Public Endpoints (No Authentication Required)
- `GET /api/courses` - Browse courses
- `GET /api/courses/[id]` - View course details
- `POST /api/auth/signin` - Sign in
- `POST /api/auth/signup` - Sign up

### Protected Endpoints (Authentication Required)
- All enrollment endpoints
- Course creation/editing
- Profile management
- All admin endpoints

---

## Rate Limiting

APIs have built-in protection against abuse:
- Authentication attempts: Limited to prevent brute force attacks
- Course creation: Limited to prevent spam
- Enrollment: Prevented duplicate enrollments

---

## Examples

### Complete Enrollment Flow
```javascript
// 1. Sign in
const signInResponse = await fetch('/api/auth/signin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'student@example.com',
    password: 'password123'
  })
});

// 2. Browse courses
const coursesResponse = await fetch('/api/courses?category=programming');
const { courses } = await coursesResponse.json();

// 3. Enroll in a course
const enrollResponse = await fetch('/api/enrollments', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    course_id: courses[0].id
  })
});

// 4. Check enrollments
const myEnrollments = await fetch('/api/enrollments');
```

---

## Support

For API issues or questions:
1. Check this documentation first
2. Review error messages carefully
3. Verify authentication status
4. Contact support with specific error details

---

**Last Updated**: August 2025
**API Version**: 1.0
**Documentation Version**: 1.0

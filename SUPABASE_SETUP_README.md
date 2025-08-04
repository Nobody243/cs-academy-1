# CS Academy - Supabase Setup Guide

## 🚀 Quick Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `.env.local` and update with your Supabase credentials:

```bash
cp .env.example .env.local
```

Update the following values in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key

### 2. Database Setup
1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase_setup.sql`
4. Run the SQL script to create tables and policies

### 3. Features Included

#### 🔐 Authentication
- User signup with email verification
- User signin/signout
- Automatic profile creation
- Protected routes via middleware

#### 📚 Course Management
- View all courses
- Search courses
- Course enrollment system
- Progress tracking

#### 👤 User Profiles
- Automatic profile creation on signup
- Profile management
- User enrollment history

### 4. Available Services

#### CoursesService
```typescript
// Get all courses
const { data, error } = await CoursesService.getAllCourses()

// Search courses
const { data, error } = await CoursesService.searchCourses('react')

// Create course (admin only)
const { data, error } = await CoursesService.createCourse(courseData)
```

#### EnrollmentsService
```typescript
// Enroll in course
const { data, error } = await EnrollmentsService.enrollUser({
  user_id: user.id,
  course_id: courseId
})

// Get user enrollments
const { data, error } = await EnrollmentsService.getUserEnrollments(userId)

// Update progress
const { data, error } = await EnrollmentsService.updateProgress(enrollmentId, 75)
```

#### ProfilesService
```typescript
// Get user profile
const { data, error } = await ProfilesService.getProfile(userId)

// Update profile
const { data, error } = await ProfilesService.updateProfile(userId, updates)
```

### 5. Authentication Usage
```typescript
import { useAuth } from '@/contexts/AuthContext'

function MyComponent() {
  const { user, signIn, signUp, signOut, loading } = useAuth()
  
  // Use authentication methods
}
```

### 6. Protected Routes
The middleware automatically protects these routes:
- `/dashboard` - Requires authentication
- `/profile` - Requires authentication
- `/auth/*` - Redirects authenticated users

### 7. Database Tables Created
- `profiles` - User profile information
- `courses` - Course catalog
- `enrollments` - User course enrollments

### 8. Sample Data
The setup script includes 5 sample courses to get you started!

## 🎯 Next Steps
1. Run the SQL setup script in Supabase
2. Update your environment variables
3. Start developing with `npm run dev`
4. Test authentication with the signup/signin forms

That's it! Your CS Academy now has full Supabase integration! 🎉

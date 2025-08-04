# 🔧 Environment Setup Instructions

## 1. Supabase Project Setup

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once your project is ready, go to Settings → API
3. Copy your Project URL and anon/public key

## 2. Environment Variables

Create a `.env.local` file in your project root:

```bash
# Copy from .env.example and update with your values
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 3. Database Setup

1. In your Supabase dashboard, go to SQL Editor
2. Copy the contents of `supabase_setup.sql`
3. Paste and run it in the SQL Editor
4. This will create all necessary tables, policies, and sample data

## 4. Test the Setup

1. Start the development server: `npm run dev`
2. Visit `http://localhost:3000`
3. Try signing up with a new account
4. Test signing in/out
5. Visit `/dashboard` (should require authentication)

## 5. Features Ready to Use

✅ **Authentication**
- User signup/signin/signout
- Protected routes
- Automatic profile creation

✅ **Course Management**
- View courses on homepage
- Browse courses page
- Course enrollment system

✅ **User Dashboard**
- View enrolled courses
- Track progress
- Manage profile

## 6. Troubleshooting

**Common Issues:**
- Make sure environment variables are set correctly
- Verify Supabase SQL script ran successfully
- Check browser console for any errors
- Ensure you're using the correct Supabase project URL/keys

**Route Protection:**
- `/dashboard` and `/profile` require authentication
- `/auth/signin` and `/auth/signup` redirect authenticated users
- All other routes are public

## 7. Development Notes

- All Supabase client code is in `src/lib/supabase/`
- Services for CRUD operations are in `src/services/`
- Authentication context is in `src/contexts/AuthContext.tsx`
- Route protection is handled in `src/middleware.ts`

You're all set! 🚀

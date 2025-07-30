# Supabase Setup Guide

## 🚀 Quick Setup Instructions

### Step 1: Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign up/sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - Name: `cs-academy` (or any name you prefer)
   - Database Password: Create a strong password (save this!)
   - Region: Choose closest to your location
5. Click "Create new project"

### Step 2: Get Your Project Credentials
1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:

   **Project URL:** `https://your-project-ref.supabase.co`
   **Project API Keys:**
   - `anon` `public` key (this is safe to use in browsers)
   - `service_role` `secret` key (keep this secret!)

### Step 3: Update Environment Variables
Replace the placeholder values in `.env.local` with your actual Supabase credentials:

```bash
# Your actual Supabase values
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3001
```

### Step 4: Set Up Database Schema
1. In your Supabase dashboard, go to **SQL Editor**
2. Run the following SQL to create the necessary tables:

```sql
-- Enable Row Level Security
ALTER TABLE auth.users ENABLE row_level_security;

-- Create profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  role TEXT CHECK (role IN ('student', 'instructor', 'admin')) DEFAULT 'student',
  expertise TEXT[],
  phone TEXT,
  location TEXT,
  website TEXT,
  linkedin TEXT,
  github TEXT,
  twitter TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create courses table
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  thumbnail_url TEXT,
  instructor_id UUID REFERENCES profiles(id) NOT NULL,
  category TEXT NOT NULL,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')) NOT NULL,
  price DECIMAL(10,2) DEFAULT 0,
  duration_weeks INTEGER DEFAULT 1,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create webinars table
CREATE TABLE webinars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  thumbnail_url TEXT,
  instructor_id UUID REFERENCES profiles(id) NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  max_participants INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create enrollments table
CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) NOT NULL,
  course_id UUID REFERENCES courses(id) NOT NULL,
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  progress DECIMAL(5,2) DEFAULT 0,
  UNIQUE(user_id, course_id)
);

-- Set up Row Level Security policies
-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Courses policies (readable by all authenticated users)
CREATE POLICY "Courses are viewable by authenticated users" ON courses
  FOR SELECT TO authenticated USING (true);

-- Webinars policies (readable by all authenticated users)
CREATE POLICY "Webinars are viewable by authenticated users" ON webinars
  FOR SELECT TO authenticated USING (true);

-- Enrollments policies
CREATE POLICY "Users can view own enrollments" ON enrollments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own enrollments" ON enrollments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE row_level_security;
ALTER TABLE courses ENABLE row_level_security;
ALTER TABLE webinars ENABLE row_level_security;
ALTER TABLE enrollments ENABLE row_level_security;

-- Create function to handle profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (new.id, new.email, COALESCE(new.raw_user_meta_data->>'full_name', ''));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to auto-create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

### Step 5: Configure Authentication
1. In Supabase dashboard, go to **Authentication** → **Settings**
2. Under **Site URL**, add: `http://localhost:3001`
3. Under **Redirect URLs**, add: `http://localhost:3001/auth/callback`

### Step 6: Test the Setup
1. Restart your development server:
   ```bash
   npm run dev
   ```
2. Navigate to `http://localhost:3001`
3. Try signing up with a new account
4. Check if the profile is created in the Supabase dashboard

## 🔧 Troubleshooting

### Common Issues:

1. **"Invalid API key" error:**
   - Double-check your API keys in `.env.local`
   - Ensure no extra spaces or quotes around the keys

2. **"Project not found" error:**
   - Verify the project URL is correct
   - Make sure your project is active in Supabase

3. **Authentication not working:**
   - Check Site URL and Redirect URLs in Supabase Auth settings
   - Ensure they match your local development URL

4. **Database connection issues:**
   - Verify all tables are created properly
   - Check Row Level Security policies are enabled

### Environment Variables Format:
```bash
# ✅ Correct format
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key_here

# ❌ Incorrect format (no quotes, no spaces)
NEXT_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY= eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 📚 Next Steps

After successful setup:
1. Test user registration and authentication
2. Try creating and editing your profile
3. Test the search functionality
4. Explore the protected routes

For any issues, check the browser console and Supabase logs in the dashboard.

# Database Setup Guide for CS Academy

## Overview
This guide helps you set up the database tables properly so courses and instructors are linked correctly.

## Required Database Tables

### 1. Profiles Table (Enhanced)
```sql
-- Update the profiles table to include role and instructor fields
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS role TEXT CHECK (role IN ('student', 'instructor', 'admin')) DEFAULT 'student',
ADD COLUMN IF NOT EXISTS bio TEXT,
ADD COLUMN IF NOT EXISTS avatar_url TEXT,
ADD COLUMN IF NOT EXISTS expertise TEXT[],
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- Create trigger to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at 
BEFORE UPDATE ON profiles 
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 2. Courses Table (Enhanced)
```sql
-- Update courses table to link with instructor profiles
ALTER TABLE courses 
ADD COLUMN IF NOT EXISTS instructor_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
ADD COLUMN IF NOT EXISTS instructor_name TEXT,
ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'General',
ADD COLUMN IF NOT EXISTS tags TEXT[],
ADD COLUMN IF NOT EXISTS thumbnail_url TEXT,
ADD COLUMN IF NOT EXISTS is_published BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS max_students INTEGER,
ADD COLUMN IF NOT EXISTS rating DECIMAL(3,2),
ADD COLUMN IF NOT EXISTS total_lessons INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- Change level column to use enum-like constraint
ALTER TABLE courses 
DROP CONSTRAINT IF EXISTS courses_level_check,
ADD CONSTRAINT courses_level_check CHECK (level IN ('beginner', 'intermediate', 'advanced'));

-- Update the old instructor column if it exists
-- You can migrate existing instructor names to instructor_name column
UPDATE courses 
SET instructor_name = instructor 
WHERE instructor_name IS NULL AND instructor IS NOT NULL;

-- Drop old instructor column if you want (optional)
-- ALTER TABLE courses DROP COLUMN IF EXISTS instructor;

-- Create trigger for updated_at
CREATE TRIGGER update_courses_updated_at 
BEFORE UPDATE ON courses 
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 3. Enrollments Table (Enhanced)
```sql
-- Update enrollments table
ALTER TABLE enrollments 
ADD COLUMN IF NOT EXISTS status TEXT CHECK (status IN ('active', 'completed', 'paused', 'cancelled')) DEFAULT 'active',
ADD COLUMN IF NOT EXISTS completed_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS last_accessed TIMESTAMP WITH TIME ZONE DEFAULT NOW();
```

## Sample Data Setup

### 1. Create Admin User
```sql
-- Insert an admin user (replace with your actual user ID from auth.users)
INSERT INTO profiles (id, email, full_name, role) 
VALUES (
    'YOUR_USER_ID_HERE', -- Replace with actual user ID from Supabase Auth
    'admin@csacademy.com',
    'CS Academy Admin',
    'admin'
);
```

### 2. Create Sample Instructors
```sql
-- Insert sample instructors
INSERT INTO profiles (id, email, full_name, role, bio, expertise) VALUES 
(
    gen_random_uuid(),
    'john.doe@csacademy.com',
    'John Doe',
    'instructor',
    'Senior Full-Stack Developer with 10+ years of experience in web technologies.',
    ARRAY['JavaScript', 'React', 'Node.js', 'TypeScript']
),
(
    gen_random_uuid(),
    'jane.smith@csacademy.com',
    'Jane Smith',
    'instructor',
    'AI/ML Expert and Data Scientist with expertise in Python and machine learning.',
    ARRAY['Python', 'Machine Learning', 'Data Science', 'TensorFlow']
),
(
    gen_random_uuid(),
    'mike.wilson@csacademy.com',
    'Mike Wilson',
    'instructor',
    'Mobile Development Specialist focusing on React Native and Flutter.',
    ARRAY['React Native', 'Flutter', 'Mobile Development', 'iOS', 'Android']
);
```

### 3. Update Existing Courses
```sql
-- First, let's get the instructor IDs
-- You'll need to replace these with actual IDs from your instructors

-- Get instructor IDs (run this first to see the IDs)
SELECT id, full_name FROM profiles WHERE role = 'instructor';

-- Then update courses with proper instructor links
-- Replace the UUIDs below with actual instructor IDs from the query above

UPDATE courses SET 
    instructor_id = (SELECT id FROM profiles WHERE full_name = 'John Doe' AND role = 'instructor' LIMIT 1),
    instructor_name = 'John Doe',
    category = 'Web Development',
    is_published = true,
    total_lessons = 12
WHERE title LIKE '%Web%' OR title LIKE '%JavaScript%' OR title LIKE '%React%';

UPDATE courses SET 
    instructor_id = (SELECT id FROM profiles WHERE full_name = 'Jane Smith' AND role = 'instructor' LIMIT 1),
    instructor_name = 'Jane Smith',
    category = 'Data Science',
    is_published = true,
    total_lessons = 15
WHERE title LIKE '%Python%' OR title LIKE '%Data%' OR title LIKE '%AI%' OR title LIKE '%Machine Learning%';

UPDATE courses SET 
    instructor_id = (SELECT id FROM profiles WHERE full_name = 'Mike Wilson' AND role = 'instructor' LIMIT 1),
    instructor_name = 'Mike Wilson',
    category = 'Mobile Development',
    is_published = true,
    total_lessons = 10
WHERE title LIKE '%Mobile%' OR title LIKE '%React Native%' OR title LIKE '%Flutter%';
```

### 4. Create Sample Courses (if you don't have any)
```sql
-- Insert sample courses with proper instructor linking
INSERT INTO courses (
    title, description, instructor_id, instructor_name, duration, level, 
    price, category, tags, is_published, total_lessons
) VALUES 
(
    'Complete React Development Course',
    'Master React from basics to advanced concepts including hooks, context, and state management.',
    (SELECT id FROM profiles WHERE full_name = 'John Doe' AND role = 'instructor' LIMIT 1),
    'John Doe',
    '8 weeks',
    'intermediate',
    299.99,
    'Web Development',
    ARRAY['React', 'JavaScript', 'Frontend', 'Web Development'],
    true,
    24
),
(
    'Python for Data Science',
    'Learn Python programming specifically for data analysis, visualization, and machine learning.',
    (SELECT id FROM profiles WHERE full_name = 'Jane Smith' AND role = 'instructor' LIMIT 1),
    'Jane Smith',
    '10 weeks',
    'beginner',
    399.99,
    'Data Science',
    ARRAY['Python', 'Data Science', 'Pandas', 'NumPy', 'Matplotlib'],
    true,
    30
),
(
    'Mobile App Development with React Native',
    'Build cross-platform mobile applications using React Native and JavaScript.',
    (SELECT id FROM profiles WHERE full_name = 'Mike Wilson' AND role = 'instructor' LIMIT 1),
    'Mike Wilson',
    '6 weeks',
    'intermediate',
    349.99,
    'Mobile Development',
    ARRAY['React Native', 'Mobile', 'JavaScript', 'iOS', 'Android'],
    true,
    18
);
```

## Steps to Execute

1. **Open Supabase Dashboard**
   - Go to your Supabase project
   - Navigate to SQL Editor

2. **Run the ALTER TABLE commands** (one by one):
   - First run the profiles table updates
   - Then run the courses table updates  
   - Finally run the enrollments table updates

3. **Get your user ID**:
   ```sql
   SELECT id, email FROM auth.users WHERE email = 'your_email@example.com';
   ```

4. **Create admin user** using your actual user ID

5. **Create instructors** using the sample data

6. **Update or create courses** with proper instructor links

## Verification

After setup, verify everything works:

```sql
-- Check profiles with roles
SELECT id, email, full_name, role FROM profiles;

-- Check courses with instructor links
SELECT 
    c.title, 
    c.instructor_name, 
    c.category, 
    c.level, 
    c.is_published,
    p.full_name as instructor_profile_name
FROM courses c
LEFT JOIN profiles p ON c.instructor_id = p.id;

-- Check enrollments
SELECT 
    e.*, 
    c.title as course_title,
    p.full_name as student_name
FROM enrollments e
JOIN courses c ON e.course_id = c.id
JOIN profiles p ON e.user_id = p.id;
```

## Important Notes

- **Backup First**: Always backup your database before running migrations
- **Replace IDs**: Make sure to replace placeholder UUIDs with actual IDs
- **Test Incrementally**: Run one section at a time and verify results
- **Check Constraints**: The new constraints ensure data integrity

After this setup, your application will automatically link courses with instructors properly, and you won't need to change code every time you add new data.

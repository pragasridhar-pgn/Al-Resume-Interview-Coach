/*
  # AI Resume & Interview Coach - Initial Database Schema

  ## Overview
  This migration creates the complete database structure for the AI Resume & Interview Coach platform.

  ## New Tables
  
  ### 1. `profiles`
  - `id` (uuid, primary key, references auth.users)
  - `email` (text, not null)
  - `full_name` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### 2. `resumes`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `title` (text, not null)
  - `file_url` (text)
  - `content` (text)
  - `analysis_score` (integer)
  - `analysis_feedback` (jsonb)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### 3. `interview_sessions`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `job_role` (text)
  - `difficulty` (text)
  - `messages` (jsonb)
  - `score` (integer)
  - `feedback` (text)
  - `created_at` (timestamptz)
  - `completed_at` (timestamptz)
  
  ### 4. `blog_posts`
  - `id` (uuid, primary key)
  - `title` (text, not null)
  - `slug` (text, unique)
  - `excerpt` (text)
  - `content` (text)
  - `image_url` (text)
  - `category` (text)
  - `published` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### 5. `contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null)
  - `email` (text, not null)
  - `subject` (text)
  - `message` (text, not null)
  - `created_at` (timestamptz)

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Policies created for authenticated users to manage their own data
  - Public read access for blog posts
  - Anyone can submit contact messages
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Resumes table
CREATE TABLE IF NOT EXISTS resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  file_url text,
  content text,
  analysis_score integer DEFAULT 0,
  analysis_feedback jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own resumes"
  ON resumes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own resumes"
  ON resumes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own resumes"
  ON resumes FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own resumes"
  ON resumes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Interview sessions table
CREATE TABLE IF NOT EXISTS interview_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  job_role text DEFAULT 'General',
  difficulty text DEFAULT 'Medium',
  messages jsonb DEFAULT '[]',
  score integer,
  feedback text,
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

ALTER TABLE interview_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own interview sessions"
  ON interview_sessions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own interview sessions"
  ON interview_sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own interview sessions"
  ON interview_sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own interview sessions"
  ON interview_sessions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text,
  image_url text,
  category text DEFAULT 'Career Tips',
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts FOR SELECT
  TO public
  USING (published = true);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert contact messages"
  ON contact_messages FOR INSERT
  TO public
  WITH CHECK (true);

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, image_url, category, published) VALUES
('10 Tips to Ace Your Next Interview', '10-tips-ace-interview', 'Master the art of interviewing with these proven strategies from industry experts.', 'Interviewing can be nerve-wracking, but with the right preparation, you can ace any interview...', 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800', 'Interview Tips', true),
('How to Write a Resume That Gets Noticed', 'resume-gets-noticed', 'Learn the secrets to crafting a resume that stands out to recruiters and hiring managers.', 'Your resume is your first impression with potential employers. Here''s how to make it count...', 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800', 'Resume Writing', true),
('Top AI Tools for Job Seekers in 2025', 'ai-tools-job-seekers-2025', 'Discover the latest AI-powered tools that can supercharge your job search.', 'Artificial Intelligence is transforming the job search process. Here are the top tools...', 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800', 'Career Tools', true),
('Negotiating Your Salary: A Complete Guide', 'salary-negotiation-guide', 'Everything you need to know about negotiating a better salary and benefits package.', 'Salary negotiation is a critical skill that can significantly impact your career earnings...', 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800', 'Career Growth', true),
('LinkedIn Profile Optimization Tips', 'linkedin-optimization-tips', 'Transform your LinkedIn profile into a powerful job search tool.', 'LinkedIn is more than just an online resume - it''s your professional brand...', 'https://images.pexels.com/photos/267569/pexels-photo-267569.jpeg?auto=compress&cs=tinysrgb&w=800', 'Professional Branding', true),
('Common Interview Mistakes to Avoid', 'common-interview-mistakes', 'Don''t let these common mistakes cost you your dream job.', 'Even experienced professionals can make interview mistakes. Here''s what to avoid...', 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800', 'Interview Tips', true)
ON CONFLICT (slug) DO NOTHING;
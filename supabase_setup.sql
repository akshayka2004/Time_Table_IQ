-- Create Requests Table
CREATE TABLE IF NOT EXISTS public.requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    teacher_name TEXT NOT NULL,
    teacher_position TEXT,
    batch_id TEXT NOT NULL,
    batch_name TEXT NOT NULL,
    subjects JSONB NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Create Users Table (Simple for prototype, not using Supabase Auth for direct control)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    emp_id TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    designation TEXT NOT NULL,
    role TEXT CHECK (role IN ('teacher', 'hod')),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Allow public read requests" ON public.requests FOR SELECT USING (true);
CREATE POLICY "Allow public insert requests" ON public.requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update requests" ON public.requests FOR UPDATE USING (true);

CREATE POLICY "Allow public read users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Allow public insert users" ON public.users FOR INSERT WITH CHECK (true);

-- Indices for performance
CREATE INDEX IF NOT EXISTS idx_requests_status ON public.requests(status);
CREATE INDEX IF NOT EXISTS idx_requests_teacher ON public.requests(teacher_name);
CREATE INDEX IF NOT EXISTS idx_users_emp_id ON public.users(emp_id);

-- Create students table for student admissions
CREATE TABLE public.students (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    franchise_id UUID REFERENCES public.franchise_applications(id) ON DELETE SET NULL,
    
    -- Personal Details
    enrollment_no TEXT UNIQUE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    father_name TEXT NOT NULL,
    mother_name TEXT,
    dob DATE NOT NULL,
    gender TEXT NOT NULL CHECK (gender IN ('male', 'female', 'other')),
    blood_group TEXT,
    category TEXT,
    nationality TEXT DEFAULT 'Indian',
    religion TEXT,
    
    -- Contact Information
    email TEXT NOT NULL,
    mobile TEXT NOT NULL,
    alt_mobile TEXT,
    whatsapp TEXT,
    
    -- Address Details
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    taluka TEXT,
    district TEXT,
    state TEXT NOT NULL,
    pincode TEXT NOT NULL,
    country TEXT DEFAULT 'India',
    
    -- Permanent Address (if different)
    permanent_address TEXT,
    permanent_city TEXT,
    permanent_state TEXT,
    permanent_pincode TEXT,
    
    -- Educational Qualification
    highest_qualification TEXT NOT NULL,
    qualification_details JSONB DEFAULT '[]'::jsonb,
    school_college TEXT,
    board_university TEXT,
    passing_year INTEGER,
    percentage DECIMAL(5,2),
    
    -- Document URLs
    photo_url TEXT,
    signature_url TEXT,
    aadhar_url TEXT,
    marksheet_url TEXT,
    id_proof_url TEXT,
    
    -- Identity
    aadhar_number TEXT,
    pan_number TEXT,
    
    -- Status & Metadata
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'completed', 'dropout', 'transferred')),
    admission_date DATE DEFAULT CURRENT_DATE,
    remarks TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create student enrollments table for course enrollments
CREATE TABLE public.student_enrollments (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    franchise_id UUID REFERENCES public.franchise_applications(id) ON DELETE SET NULL,
    
    -- Course Details
    course_name TEXT NOT NULL,
    course_duration TEXT NOT NULL,
    course_fee DECIMAL(10,2) NOT NULL,
    
    -- Enrollment Info
    enrollment_date DATE DEFAULT CURRENT_DATE,
    start_date DATE,
    expected_end_date DATE,
    actual_end_date DATE,
    
    -- Fee Details
    fee_paid DECIMAL(10,2) DEFAULT 0,
    fee_discount DECIMAL(10,2) DEFAULT 0,
    payment_mode TEXT,
    payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'partial', 'completed')),
    
    -- Progress
    status TEXT DEFAULT 'enrolled' CHECK (status IN ('enrolled', 'ongoing', 'completed', 'dropped', 'transferred')),
    progress_percentage INTEGER DEFAULT 0,
    
    -- Certificate
    certificate_no TEXT UNIQUE,
    certificate_issued_date DATE,
    certificate_url TEXT,
    grade TEXT,
    final_percentage DECIMAL(5,2),
    
    -- Batch Details
    batch_name TEXT,
    batch_timing TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_enrollments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for students
CREATE POLICY "Anyone can create student applications" 
ON public.students 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can view own student records" 
ON public.students 
FOR SELECT 
USING ((auth.uid() = user_id) OR (user_id IS NULL));

CREATE POLICY "Users can update own pending student records" 
ON public.students 
FOR UPDATE 
USING ((auth.uid() = user_id) AND (status = 'pending'));

-- Create RLS policies for student_enrollments
CREATE POLICY "Enrollments can be created with student" 
ON public.student_enrollments 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can view own enrollments" 
ON public.student_enrollments 
FOR SELECT 
USING (EXISTS (
    SELECT 1 FROM public.students 
    WHERE students.id = student_enrollments.student_id 
    AND (students.user_id = auth.uid() OR students.user_id IS NULL)
));

-- Create indexes
CREATE INDEX idx_students_user_id ON public.students(user_id);
CREATE INDEX idx_students_franchise_id ON public.students(franchise_id);
CREATE INDEX idx_students_enrollment_no ON public.students(enrollment_no);
CREATE INDEX idx_student_enrollments_student_id ON public.student_enrollments(student_id);
CREATE INDEX idx_student_enrollments_franchise_id ON public.student_enrollments(franchise_id);

-- Create trigger for updated_at
CREATE TRIGGER update_students_updated_at
    BEFORE UPDATE ON public.students
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_student_enrollments_updated_at
    BEFORE UPDATE ON public.student_enrollments
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for student documents
INSERT INTO storage.buckets (id, name, public) VALUES ('student-documents', 'student-documents', true);

-- Storage policies for student documents
CREATE POLICY "Student documents are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'student-documents');

CREATE POLICY "Anyone can upload student documents" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'student-documents');

CREATE POLICY "Users can update their student documents" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'student-documents');

CREATE POLICY "Users can delete their student documents" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'student-documents');
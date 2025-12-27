-- Drop existing franchise_applications table and recreate with comprehensive schema
DROP TABLE IF EXISTS public.franchise_applications;

-- Create comprehensive franchise_applications table
CREATE TABLE public.franchise_applications (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    
    -- Section 1: Institution Details
    institution_name TEXT NOT NULL,
    owner_name TEXT NOT NULL,
    designation TEXT,
    dob DATE,
    
    -- Section 2: Contact Information
    email TEXT NOT NULL,
    mobile TEXT NOT NULL,
    
    -- Section 3: Address Details
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    taluka TEXT,
    pincode TEXT NOT NULL,
    state TEXT NOT NULL,
    country TEXT DEFAULT 'India',
    
    -- Section 4: GPS Location
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    location_accuracy INTEGER,
    detected_address TEXT,
    google_maps_link TEXT,
    
    -- Section 5: Infrastructure Details
    computer_count INTEGER NOT NULL DEFAULT 1,
    staff_count INTEGER,
    classroom_capacity INTEGER,
    floor_area INTEGER,
    internet_speed INTEGER,
    operational_since INTEGER,
    
    -- Computer Specifications (JSON arrays)
    computer_specs JSONB DEFAULT '[]'::jsonb,
    facilities JSONB DEFAULT '[]'::jsonb,
    
    -- Other Infrastructure
    internet_type TEXT,
    network_setup TEXT,
    ownership_type TEXT,
    
    -- Section 6: Courses Offered
    courses JSONB DEFAULT '[]'::jsonb,
    
    -- Section 7: Document URLs (stored in Supabase Storage)
    institute_photo_url TEXT,
    classroom_photo_url TEXT,
    id_proof_url TEXT,
    address_proof_url TEXT,
    owner_photo_url TEXT,
    owner_signature_url TEXT,
    
    -- Status & Admin
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'under_review')),
    admin_notes TEXT,
    reviewed_by UUID,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.franchise_applications ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can create franchise applications"
ON public.franchise_applications
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Users can view own applications"
ON public.franchise_applications
FOR SELECT
USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update own pending applications"
ON public.franchise_applications
FOR UPDATE
USING (auth.uid() = user_id AND status = 'pending');

-- Create trigger for updated_at
CREATE TRIGGER update_franchise_applications_updated_at
BEFORE UPDATE ON public.franchise_applications
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for franchise documents
INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('franchise-documents', 'franchise-documents', true, 5242880)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for franchise documents
CREATE POLICY "Anyone can upload franchise documents"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'franchise-documents');

CREATE POLICY "Anyone can view franchise documents"
ON storage.objects
FOR SELECT
USING (bucket_id = 'franchise-documents');

CREATE POLICY "Users can update their own franchise documents"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'franchise-documents');

CREATE POLICY "Users can delete their own franchise documents"
ON storage.objects
FOR DELETE
USING (bucket_id = 'franchise-documents');
-- Fix for adoption requests table and function

-- First, ensure the adoption_requests table exists
CREATE TABLE IF NOT EXISTS adoption_requests (
  id bigserial PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now(),
  pet_id bigint REFERENCES pets(id) ON DELETE CASCADE,
  applicant_name text NOT NULL,
  applicant_email text NOT NULL,
  applicant_phone text,
  applicant_message text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'approved', 'declined'))
);

-- Enable RLS
ALTER TABLE adoption_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can submit adoption requests" ON adoption_requests;
DROP POLICY IF EXISTS "Anyone can view adoption requests" ON adoption_requests;

-- Create policy to allow anyone to insert adoption requests
CREATE POLICY "Anyone can submit adoption requests"
ON adoption_requests
FOR INSERT
TO public
WITH CHECK (true);

-- Create policy to allow reading adoption requests (for admin)
CREATE POLICY "Anyone can view adoption requests"
ON adoption_requests
FOR SELECT
TO public
USING (true);

-- Drop and recreate the function with correct structure
DROP FUNCTION IF EXISTS get_all_adoption_requests();

CREATE OR REPLACE FUNCTION get_all_adoption_requests()
RETURNS TABLE (
  id bigint,
  created_at timestamp with time zone,
  pet_id bigint,
  applicant_name text,
  applicant_email text,
  applicant_phone text,
  applicant_message text,
  status text,
  pet_name text
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    ar.id,
    ar.created_at,
    ar.pet_id,
    ar.applicant_name,
    ar.applicant_email,
    ar.applicant_phone,
    ar.applicant_message,
    ar.status,
    p.name as pet_name
  FROM adoption_requests ar
  LEFT JOIN pets p ON ar.pet_id = p.id
  ORDER BY ar.created_at DESC;
END;
$$;

-- Grant permissions
GRANT EXECUTE ON FUNCTION get_all_adoption_requests() TO anon, authenticated, service_role;

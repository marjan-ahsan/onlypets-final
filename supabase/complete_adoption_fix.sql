-- Complete fix for adoption requests
-- Run this entire script in Supabase SQL Editor

-- Step 1: Ensure adoption_requests table exists with correct structure
CREATE TABLE IF NOT EXISTS adoption_requests (
  id bigserial PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  pet_id bigint REFERENCES pets(id) ON DELETE CASCADE,
  applicant_name text NOT NULL,
  applicant_email text NOT NULL,
  applicant_phone text,
  applicant_message text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'approved', 'declined'))
);

-- Step 2: Enable RLS
ALTER TABLE adoption_requests ENABLE ROW LEVEL SECURITY;

-- Step 3: Drop existing policies
DROP POLICY IF EXISTS "Anyone can submit adoption requests" ON adoption_requests;
DROP POLICY IF EXISTS "Anyone can view adoption requests" ON adoption_requests;
DROP POLICY IF EXISTS "Enable insert for all users" ON adoption_requests;
DROP POLICY IF EXISTS "Enable read for all users" ON adoption_requests;

-- Step 4: Create new policies
CREATE POLICY "Enable insert for all users"
ON adoption_requests
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "Enable read for all users"
ON adoption_requests
FOR SELECT
TO public
USING (true);

-- Step 5: Drop and recreate the function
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
    COALESCE(p.name, 'Unknown') as pet_name
  FROM adoption_requests ar
  LEFT JOIN pets p ON ar.pet_id = p.id
  ORDER BY ar.created_at DESC;
END;
$$;

-- Step 6: Grant permissions
GRANT EXECUTE ON FUNCTION get_all_adoption_requests() TO anon;
GRANT EXECUTE ON FUNCTION get_all_adoption_requests() TO authenticated;
GRANT EXECUTE ON FUNCTION get_all_adoption_requests() TO service_role;

-- Step 7: Grant table permissions
GRANT SELECT, INSERT ON adoption_requests TO anon;
GRANT SELECT, INSERT, UPDATE ON adoption_requests TO authenticated;
GRANT ALL ON adoption_requests TO service_role;

-- Step 8: Test the function (optional - comment out if not needed)
-- SELECT * FROM get_all_adoption_requests();

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Adoption requests setup completed successfully!';
END $$;

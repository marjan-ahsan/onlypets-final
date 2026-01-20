-- Fix missing applicant_message column in adoption_requests table
-- Run this in Supabase SQL Editor

-- Add the missing column if it doesn't exist
ALTER TABLE adoption_requests 
ADD COLUMN IF NOT EXISTS applicant_message text;

-- Make it NOT NULL with a default for existing rows
UPDATE adoption_requests 
SET applicant_message = 'No message provided' 
WHERE applicant_message IS NULL;

ALTER TABLE adoption_requests 
ALTER COLUMN applicant_message SET NOT NULL;

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Successfully added applicant_message column to adoption_requests table!';
END $$;

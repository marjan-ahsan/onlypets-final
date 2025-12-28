-- User system for pet listers
-- Run this script in Supabase SQL Editor

-- Step 1: Create users table for pet listers
CREATE TABLE IF NOT EXISTS pet_listers (
  id bigserial PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  name text,
  phone text,
  facebook text,
  instagram text,
  last_login timestamp with time zone
);

-- Step 2: Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_pet_listers_email ON pet_listers(email);

-- Step 3: Add lister_id to pets table
ALTER TABLE pets ADD COLUMN IF NOT EXISTS lister_id bigint REFERENCES pet_listers(id) ON DELETE SET NULL;

-- Step 4: Enable RLS on pet_listers
ALTER TABLE pet_listers ENABLE ROW LEVEL SECURITY;

-- Step 5: Create policies for pet_listers
DROP POLICY IF EXISTS "Enable insert for registration" ON pet_listers;
DROP POLICY IF EXISTS "Users can view own data" ON pet_listers;
DROP POLICY IF EXISTS "Users can update own data" ON pet_listers;

CREATE POLICY "Enable insert for registration"
ON pet_listers
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "Users can view own data"
ON pet_listers
FOR SELECT
TO public
USING (true);

CREATE POLICY "Users can update own data"
ON pet_listers
FOR UPDATE
TO public
USING (true);

-- Step 6: Create function to register a new lister
CREATE OR REPLACE FUNCTION register_pet_lister(
  p_email text,
  p_password text,
  p_name text DEFAULT NULL,
  p_phone text DEFAULT NULL,
  p_facebook text DEFAULT NULL,
  p_instagram text DEFAULT NULL
)
RETURNS TABLE (
  id bigint,
  email text,
  name text,
  success boolean,
  message text
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_lister_id bigint;
  v_password_hash text;
BEGIN
  -- Hash the password (using crypt extension)
  v_password_hash := crypt(p_password, gen_salt('bf'));
  
  -- Insert new lister
  INSERT INTO pet_listers (email, password_hash, name, phone, facebook, instagram)
  VALUES (p_email, v_password_hash, p_name, p_phone, p_facebook, p_instagram)
  RETURNING pet_listers.id INTO v_lister_id;
  
  RETURN QUERY SELECT 
    v_lister_id,
    p_email,
    p_name,
    true,
    'Registration successful'::text;
    
EXCEPTION
  WHEN unique_violation THEN
    RETURN QUERY SELECT 
      NULL::bigint,
      p_email,
      NULL::text,
      false,
      'Email already registered'::text;
  WHEN OTHERS THEN
    RETURN QUERY SELECT 
      NULL::bigint,
      p_email,
      NULL::text,
      false,
      'Registration failed'::text;
END;
$$;

-- Step 7: Create function to login
CREATE OR REPLACE FUNCTION login_pet_lister(
  p_email text,
  p_password text
)
RETURNS TABLE (
  id bigint,
  email text,
  name text,
  phone text,
  facebook text,
  instagram text,
  success boolean,
  message text
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_lister pet_listers%ROWTYPE;
BEGIN
  -- Find user and verify password
  SELECT * INTO v_lister
  FROM pet_listers
  WHERE pet_listers.email = p_email
  AND password_hash = crypt(p_password, password_hash);
  
  IF FOUND THEN
    -- Update last login
    UPDATE pet_listers SET last_login = now() WHERE pet_listers.id = v_lister.id;
    
    RETURN QUERY SELECT 
      v_lister.id,
      v_lister.email,
      v_lister.name,
      v_lister.phone,
      v_lister.facebook,
      v_lister.instagram,
      true,
      'Login successful'::text;
  ELSE
    RETURN QUERY SELECT 
      NULL::bigint,
      p_email,
      NULL::text,
      NULL::text,
      NULL::text,
      NULL::text,
      false,
      'Invalid email or password'::text;
  END IF;
END;
$$;

-- Step 8: Create function to get lister's pets
CREATE OR REPLACE FUNCTION get_lister_pets(p_lister_id bigint)
RETURNS TABLE (
  id bigint,
  name text,
  species text,
  breed text,
  age integer,
  status text,
  created_at timestamp with time zone,
  photos text[]
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.name,
    p.species,
    p.breed,
    p.age,
    p.status,
    p.created_at,
    p.photos
  FROM pets p
  WHERE p.lister_id = p_lister_id
  ORDER BY p.created_at DESC;
END;
$$;

-- Step 9: Grant permissions
GRANT EXECUTE ON FUNCTION register_pet_lister TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION login_pet_lister TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION get_lister_pets TO anon, authenticated, service_role;

GRANT SELECT, INSERT, UPDATE ON pet_listers TO anon, authenticated, service_role;
GRANT USAGE, SELECT ON SEQUENCE pet_listers_id_seq TO anon, authenticated, service_role;

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Pet lister user system setup completed successfully!';
END $$;

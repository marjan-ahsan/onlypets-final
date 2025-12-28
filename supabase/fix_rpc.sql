-- Function to update pet status
-- This function is SECURITY DEFINER to allow the admin panel (using anon key) to update status
-- In a real production app, you should implement proper auth and check for an admin role.
CREATE OR REPLACE FUNCTION update_pet_status(p_ids bigint[], p_status text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE pets
  SET status = p_status
  WHERE id = ANY(p_ids);
END;
$$;

-- Grant execute permission to anon (public) so the admin panel can call it
GRANT EXECUTE ON FUNCTION update_pet_status(bigint[], text) TO anon;
GRANT EXECUTE ON FUNCTION update_pet_status(bigint[], text) TO authenticated;
GRANT EXECUTE ON FUNCTION update_pet_status(bigint[], text) TO service_role;

-- RLS Policy to allow viewing available pets (if not already present)
-- Run this if pets are not showing up in the public listing even after approval
-- ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Public pets are viewable by everyone" 
-- ON pets FOR SELECT 
-- USING (status = 'available');

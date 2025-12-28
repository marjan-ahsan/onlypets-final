import { createClient } from '@supabase/supabase-js';

// Values are injected at build time via vite.config.ts define option
// This keeps them out of source code while still being accessible client-side
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  const errorMsg = `
❌ Supabase Configuration Missing!

Please set the following environment variables in Vercel:
- SUPABASE_URL
- SUPABASE_ANON_KEY

Go to: Vercel Dashboard → Your Project → Settings → Environment Variables

See VERCEL_SETUP.md for detailed instructions.
  `;
  console.error(errorMsg);
  // Still create client to prevent app crash, but operations will fail
  // This allows the app to render and show error messages
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

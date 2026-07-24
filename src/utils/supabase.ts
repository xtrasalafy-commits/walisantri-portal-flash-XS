import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ep-rough-paper-ayl6lpp4-pooler.c-5.us-east-2.aws.neon.tech';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwLXJvdWNoLXBhdGgtYXlsNmxwcCIsInJvbGUiOiJhbm9uYW1lbnQiLCJpYXQiOjE3MjQ3NDU1NzksImV4cCI6MjA0MDMyMTU3OX0.0zuLNaQMCRGXLs1XwZPPuHy7fBfFM5GW736mJTGqPr0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    detectSessionInUrl: false
  }
});
export default supabase;

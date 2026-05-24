import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://bralknfbqtusspjbcpnj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJyYWxrbmZicXR1c3NwamJjcG5qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NjA4ODgsImV4cCI6MjA5NDUzNjg4OH0.6idEzAVw6TG9OXJyXW8LppXU813A_DS3Nr5_nSOmdSw";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hgujcezskvbmwnmoylzv.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhndWpjZXpza3ZibXdubW95bHp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2NzM3OTYsImV4cCI6MjA4ODI0OTc5Nn0.NnlLT0p_z5DuHjwbD7-C5xx0Fmdsga-2qpmVkzwZdRE";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
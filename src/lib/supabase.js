import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = supabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export async function getPublishedProjects() {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("projects")
    .select("slug,title,description,images,sort_order")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return data || [];
}

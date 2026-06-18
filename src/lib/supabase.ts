import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://mock.supabase.co";
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "mock-key";

// Only return a real client if keys are present (rudimentary check)
export const isMockMode = supabaseUrl === "https://mock.supabase.co";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  global: { fetch: fetch.bind(window) },
});

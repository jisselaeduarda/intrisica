
"use strict";

const SUPABASE_URL =
  "https://dsmskwnzjsvwatdlasmx.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_5OKZM0zMbN1ivd-v8bjgPA_4OSYo9vF";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
window.supabaseClient = supabaseClient;
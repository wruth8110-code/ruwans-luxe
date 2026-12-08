// RUWANS LUXE - SUPABASE CONFIGURATION

const SUPABASE_URL = "https://roiiyzlseillqmemzocm.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_KuPONY3JxilO3lyCJVV4PQ_yEwqC6e3";

// Connect to Supabase
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("RUWANS LUXE Supabase connection initialized.");
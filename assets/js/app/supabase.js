// assets/js/app/supabase.js
// Client Supabase با تنظیمات امن

// بارگذاری تنظیمات
let supabaseConfig;
try {
    if (window.APP_CONFIG) {
        supabaseConfig = window.APP_CONFIG.SUPABASE_CONFIG;
    } else {
        // Fallback برای توسعه
        supabaseConfig = {
            URL: "https://kalykylvjqigqlaprlca.supabase.co",
            ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImthbHlreWx2anFpZ3FsYXBybGNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1NjI1OTcsImV4cCI6MjA3OTEzODU5N30.S8YtogVrxkqYjkgfkGpy4_mS6mqaNxmsHjxnhyBPwEY"
        };
        console.warn("Using fallback config. Make sure config/config.js is loaded.");
    }
} catch (error) {
    console.error("Error loading config:", error);
    throw new Error("Configuration failed to load");
}

// ایجاد Supabase Client
const supabaseClient = supabase.createClient(
    supabaseConfig.URL,
    supabaseConfig.ANON_KEY,
    {
        auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true
        },
        realtime: {
            params: {
                eventsPerSecond: 10
            }
        }
    }
);

// بررسی اتصال
async function testConnection() {
    try {
        const { data, error } = await supabaseClient.from('users').select('count');
        if (error) throw error;
        console.log("✅ Supabase connection successful");
        return true;
    } catch (error) {
        console.error("❌ Supabase connection failed:", error.message);
        return false;
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { supabaseClient, testConnection };
} else {
    window.supabaseClient = supabaseClient;
    window.testSupabaseConnection = testConnection;
}
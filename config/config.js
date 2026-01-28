// config/config.js
// این فایل حاوی تنظیمات حساس است
// به .gitignore اضافه کنید: config/config.js

// Supabase Configuration (مقادیر واقعی را اینجا قرار دهید)
const SUPABASE_CONFIG = {
    // URL پروژه Supabase شما
    URL: "https://kalykylvjqigqlaprlca.supabase.co",
    
    // کلید Anon عمومی (از Dashboard → Settings → API → Project API keys)
    ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImthbHlreWx2anFpZ3FsYXBybGNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1NjI1OTcsImV4cCI6MjA3OTEzODU5N30.S8YtogVrxkqYjkgfkGpy4_mS6mqaNxmsHjxnhyBPwEY"
};

// محیط اجرا
const ENVIRONMENT = {
    isProduction: window.location.hostname === 'reza185.github.io',
    isDevelopment: window.location.hostname === 'localhost'
};

// Export برای استفاده در برنامه
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SUPABASE_CONFIG, ENVIRONMENT };
} else {
    window.APP_CONFIG = { SUPABASE_CONFIG, ENVIRONMENT };
}
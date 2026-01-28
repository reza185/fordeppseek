// assets/js/main.js
// نقطه ورود اصلی JavaScript برنامه

console.log("✅ Main JS loaded - PWA Industrial Management");

// تنظیمات اولیه
document.addEventListener('DOMContentLoaded', function() {
    console.log("📄 DOM fully loaded");
    
    // مقداردهی اولیه
    initApplication();
});

// تابع اصلی مقداردهی اولیه
async function initApplication() {
    try {
        console.log("🚀 Initializing application...");
        
        // ۱. تست اتصال به Supabase
        await testConnection();
        
        // ۲. بررسی وضعیت احراز هویت
        await checkAuth();
        
        // ۳. بارگذاری ماژول صفحه فعلی
        loadPageModule();
        
        // ۴. تنظیم event listeners عمومی
        setupGlobalEvents();
        
        console.log("✅ Application initialized successfully");
        
    } catch (error) {
        console.error("❌ Application initialization failed:", error);
        showError("خطا در راه‌اندازی برنامه. لطفاً صفحه را رفرش کنید.");
    }
}

// تست اتصال
async function testConnection() {
    if (window.testSupabaseConnection) {
        const connected = await window.testSupabaseConnection();
        if (!connected) {
            throw new Error("اتصال به پایگاه داده برقرار نشد");
        }
    }
}

// بررسی احراز هویت
async function checkAuth() {
    // این تابع بعداً در auth.js تکمیل می‌شود
    console.log("🔐 Auth check placeholder");
    return true;
}

// تشخیص و بارگذاری ماژول صفحه
function loadPageModule() {
    const currentPage = getCurrentPage();
    console.log(`📱 Current page: ${currentPage}`);
    
    // ماژول‌ها به صورت دینامیک لود می‌شوند
    // این بخش در قدم‌های بعدی تکمیل می‌شود
}

// تشخیص صفحه فعلی
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('manager/dashboard')) return 'manager-dashboard';
    if (path.includes('manager/reports')) return 'manager-reports';
    if (path.includes('operator/dashboard')) return 'operator-dashboard';
    // سایر صفحات...
    return 'unknown';
}

// تنظیم event listeners عمومی
function setupGlobalEvents() {
    console.log("🔧 Setting up global event listeners");
    
    // جلوگیری از کلیک‌های دوبار
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('disabled')) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);
    
    // هندلر برای تمام دکمه‌ها
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
            console.log(`🖱️ Clicked: ${e.target.textContent || e.target.className}`);
        }
    });
    
    // هندل خطاهای全局
    window.addEventListener('error', function(e) {
        console.error('Global error:', e.error);
        // نمایش پیام خطا به کاربر
        showError('خطای سیستمی رخ داده است');
    });
}

// تابع نمایش خطا
function showError(message) {
    console.error('User error:', message);
    
    // ایجاد یا استفاده از notification سیستم
    const errorDiv = document.getElementById('error-message') || createErrorDiv();
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

// ایجاد div خطا اگر وجود ندارد
function createErrorDiv() {
    const div = document.createElement('div');
    div.id = 'error-message';
    div.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #dc3545;
        color: white;
        padding: 15px;
        border-radius: 5px;
        z-index: 9999;
        display: none;
        max-width: 300px;
    `;
    document.body.appendChild(div);
    return div;
}

// Export برای استفاده ماژولار
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initApplication, showError };
} else {
    window.app = window.app || {};
    window.app.utils = {
        showError: showError,
        getCurrentPage: getCurrentPage
    };
}
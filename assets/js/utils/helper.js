// assets/js/utils/helpers.js
// توابع کمکی عمومی

const Helpers = {
    // فرمت تاریخ فارسی
    formatDate: function(date, format = 'YYYY/MM/DD') {
        if (!date) return '';
        
        const d = new Date(date);
        const faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
        
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        
        let result = format
            .replace('YYYY', year)
            .replace('MM', month)
            .replace('DD', day);
        
        // تبدیل به اعداد فارسی
        return result.replace(/\d/g, digit => faDigits[digit]);
    },
    
    // فرمت اعداد با جداکننده هزارگان
    formatNumber: function(number) {
        if (isNaN(number)) return '۰';
        return new Intl.NumberFormat('fa-IR').format(number);
    },
    
    // کوتاه کردن متن
    truncateText: function(text, length = 100) {
        if (!text || text.length <= length) return text;
        return text.substring(0, length) + '...';
    },
    
    // ایجاد delay
    delay: function(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    // بررسی وجود مقدار
    exists: function(value) {
        return value !== null && value !== undefined && value !== '';
    },
    
    // ایجاد ID یکتا
    generateId: function() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    // کپی به کلیپ‌بورد
    copyToClipboard: async function(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (error) {
            console.error('Copy failed:', error);
            // روش fallback
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            return true;
        }
    },
    
    // دانلود فایل
    downloadFile: function(content, fileName, type = 'text/plain') {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },
    
    // گرفتن پارامتر از URL
    getUrlParam: function(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    },
    
    // تنظیم پارامتر در URL
    setUrlParam: function(name, value) {
        const url = new URL(window.location);
        url.searchParams.set(name, value);
        window.history.pushState({}, '', url);
    },
    
    // بررسی پشتیبانی مرورگر از feature
    isSupported: function(feature) {
        const features = {
            serviceWorker: 'serviceWorker' in navigator,
            indexedDB: 'indexedDB' in window,
            webPush: 'PushManager' in window,
            geolocation: 'geolocation' in navigator
        };
        return features[feature] || false;
    },
    
    // اندازه صفحه
    getViewportSize: function() {
        return {
            width: Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0),
            height: Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0)
        };
    },
    
    // اسکرول به بالا
    scrollToTop: function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Helpers;
} else {
    window.Helpers = Helpers;
}
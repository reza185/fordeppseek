// assets/js/utils/dom.js
// ابزارهای مدیریت DOM و Event Listeners

const DOMUtils = {
    // ایجاد event listener ایمن
    on: function(element, event, handler, options = false) {
        if (!element) {
            console.warn('Cannot attach event to null element');
            return;
        }
        
        element.addEventListener(event, handler, options);
        
        // بازگرداندن تابع برای حذف listener
        return () => element.removeEventListener(event, handler, options);
    },
    
    // حذف event listener
    off: function(element, event, handler) {
        if (element && event && handler) {
            element.removeEventListener(event, handler);
        }
    },
    
    // جایگزین onclick ایمن
    safeClick: function(element, handler) {
        return this.on(element, 'click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            handler.call(this, e);
        });
    },
    
    // پیدا کردن المنت با data-attribute
    findByData: function(attr, value = null) {
        const selector = value ? `[data-${attr}="${value}"]` : `[data-${attr}]`;
        return document.querySelectorAll(selector);
    },
    
    // نمایش/پنهان کردن المنت
    toggle: function(element, force) {
        if (!element) return;
        
        if (force !== undefined) {
            element.style.display = force ? '' : 'none';
        } else {
            element.style.display = element.style.display === 'none' ? '' : 'none';
        }
    },
    
    // بارگذاری تمپلیت HTML
    loadTemplate: async function(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.text();
        } catch (error) {
            console.error('Failed to load template:', error);
            return `<div class="error">خطا در بارگذاری قالب: ${url}</div>`;
        }
    },
    
    // رندر تمپلیت با داده
    renderTemplate: function(template, data) {
        return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
            return data[key] !== undefined ? data[key] : match;
        });
    },
    
    // ایجاد المنت
    createElement: function(tag, attributes = {}, children = []) {
        const element = document.createElement(tag);
        
        // تنظیم attributes
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                element.className = value;
            } else if (key === 'textContent') {
                element.textContent = value;
            } else if (key === 'innerHTML') {
                element.innerHTML = value;
            } else if (key.startsWith('on') && typeof value === 'function') {
                const event = key.substring(2).toLowerCase();
                element.addEventListener(event, value);
            } else {
                element.setAttribute(key, value);
            }
        });
        
        // اضافه کردن children
        children.forEach(child => {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else if (child instanceof Node) {
                element.appendChild(child);
            }
        });
        
        return element;
    },
    
    // حذف تمام event listeners از یک المنت
    removeAllListeners: function(element) {
        if (!element) return;
        
        const newElement = element.cloneNode(true);
        element.parentNode.replaceChild(newElement, element);
        return newElement;
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DOMUtils;
} else {
    window.DOMUtils = DOMUtils;
}
/**
 * LinkedIn Analytics Pro - Helper Utilities
 * Common utility functions used throughout the application
 */

// DOM Utilities
const DOM = {
    /**
     * Get element by ID
     */
    get: (id) => document.getElementById(id),
    
    /**
     * Query selector
     */
    query: (selector) => document.querySelector(selector),
    
    /**
     * Query all selectors
     */
    queryAll: (selector) => document.querySelectorAll(selector),
    
    /**
     * Create element with attributes
     */
    create: (tag, attributes = {}, content = '') => {
        const element = document.createElement(tag);
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                element.className = value;
            } else if (key === 'innerHTML') {
                element.innerHTML = value;
            } else {
                element.setAttribute(key, value);
            }
        });
        if (content) element.textContent = content;
        return element;
    },
    
    /**
     * Add event listener with cleanup
     */
    on: (element, event, handler, options = {}) => {
        element.addEventListener(event, handler, options);
        return () => element.removeEventListener(event, handler, options);
    },
    
    /**
     * Show element
     */
    show: (element) => {
        if (typeof element === 'string') element = DOM.get(element);
        element?.classList.remove('hidden');
    },
    
    /**
     * Hide element
     */
    hide: (element) => {
        if (typeof element === 'string') element = DOM.get(element);
        element?.classList.add('hidden');
    },
    
    /**
     * Toggle element visibility
     */
    toggle: (element) => {
        if (typeof element === 'string') element = DOM.get(element);
        element?.classList.toggle('hidden');
    }
};

// Date Utilities
const DateUtils = {
    /**
     * Format date using specified format
     */
    format: (date, format = DATE_FORMATS.display) => {
        if (!date) return '';
        if (typeof date === 'string') date = new Date(date);
        
        const year = date.getFullYear();
        const month = date.getMonth();
        const day = date.getDate();
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const seconds = date.getSeconds();
        
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                           'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        return format
            .replace('yyyy', year)
            .replace('MMM', monthNames[month])
            .replace('MM', String(month + 1).padStart(2, '0'))
            .replace('dd', String(day).padStart(2, '0'))
            .replace('HH', String(hours).padStart(2, '0'))
            .replace('mm', String(minutes).padStart(2, '0'))
            .replace('ss', String(seconds).padStart(2, '0'));
    },
    
    /**
     * Get relative time string
     */
    relative: (date) => {
        if (!date) return '';
        if (typeof date === 'string') date = new Date(date);
        
        const now = new Date();
        const diff = now - date;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const months = Math.floor(days / 30);
        const years = Math.floor(days / 365);
        
        if (years > 0) return `${years} year${years > 1 ? 's' : ''} ago`;
        if (months > 0) return `${months} month${months > 1 ? 's' : ''} ago`;
        if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
        if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        return 'Just now';
    },
    
    /**
     * Get date range for period
     */
    getRange: (period) => {
        const end = new Date();
        const start = new Date();
        
        switch (period) {
            case 'day':
                start.setDate(start.getDate() - 1);
                break;
            case 'week':
                start.setDate(start.getDate() - 7);
                break;
            case 'month':
                start.setMonth(start.getMonth() - 1);
                break;
            case 'quarter':
                start.setMonth(start.getMonth() - 3);
                break;
            case 'year':
                start.setFullYear(start.getFullYear() - 1);
                break;
            default:
                start.setDate(start.getDate() - 30);
        }
        
        return { start, end };
    },
    
    /**
     * Check if date is within range
     */
    inRange: (date, start, end) => {
        if (typeof date === 'string') date = new Date(date);
        if (typeof start === 'string') start = new Date(start);
        if (typeof end === 'string') end = new Date(end);
        
        return date >= start && date <= end;
    }
};

// Number Utilities
const NumberUtils = {
    /**
     * Format number with appropriate suffix
     */
    format: (num, decimals = 1) => {
        if (num === null || num === undefined) return '0';
        
        const absNum = Math.abs(num);
        
        if (absNum >= 1e9) {
            return (num / 1e9).toFixed(decimals) + 'B';
        } else if (absNum >= 1e6) {
            return (num / 1e6).toFixed(decimals) + 'M';
        } else if (absNum >= 1e3) {
            return (num / 1e3).toFixed(decimals) + 'K';
        }
        
        return num.toLocaleString();
    },
    
    /**
     * Format as percentage
     */
    percentage: (num, decimals = 1) => {
        if (num === null || num === undefined) return '0%';
        return (num * 100).toFixed(decimals) + '%';
    },
    
    /**
     * Calculate percentage change
     */
    percentageChange: (current, previous) => {
        if (!previous || previous === 0) return 0;
        return ((current - previous) / previous) * 100;
    },
    
    /**
     * Generate random number in range
     */
    random: (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    /**
     * Clamp number between min and max
     */
    clamp: (num, min, max) => {
        return Math.min(Math.max(num, min), max);
    }
};

// String Utilities
const StringUtils = {
    /**
     * Capitalize first letter
     */
    capitalize: (str) => {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },
    
    /**
     * Convert to title case
     */
    titleCase: (str) => {
        if (!str) return '';
        return str.split(' ').map(word => StringUtils.capitalize(word)).join(' ');
    },
    
    /**
     * Truncate string with ellipsis
     */
    truncate: (str, length = 100) => {
        if (!str || str.length <= length) return str;
        return str.substring(0, length) + '...';
    },
    
    /**
     * Remove HTML tags
     */
    stripHtml: (str) => {
        if (!str) return '';
        return str.replace(/<[^>]*>/g, '');
    },
    
    /**
     * Extract hashtags from text
     */
    extractHashtags: (str) => {
        if (!str) return [];
        const matches = str.match(REGEX_PATTERNS.hashtag);
        return matches ? matches.map(tag => tag.substring(1)) : [];
    },
    
    /**
     * Extract mentions from text
     */
    extractMentions: (str) => {
        if (!str) return [];
        const matches = str.match(REGEX_PATTERNS.mention);
        return matches ? matches.map(mention => mention.substring(1)) : [];
    },
    
    /**
     * Generate slug from string
     */
    slug: (str) => {
        if (!str) return '';
        return str
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }
};

// Array Utilities
const ArrayUtils = {
    /**
     * Remove duplicates from array
     */
    unique: (arr) => [...new Set(arr)],
    
    /**
     * Group array by key
     */
    groupBy: (arr, key) => {
        return arr.reduce((groups, item) => {
            const group = typeof key === 'function' ? key(item) : item[key];
            groups[group] = groups[group] || [];
            groups[group].push(item);
            return groups;
        }, {});
    },
    
    /**
     * Sort array by key
     */
    sortBy: (arr, key, direction = 'asc') => {
        return [...arr].sort((a, b) => {
            const aVal = typeof key === 'function' ? key(a) : a[key];
            const bVal = typeof key === 'function' ? key(b) : b[key];
            
            if (direction === 'desc') {
                return bVal > aVal ? 1 : -1;
            }
            return aVal > bVal ? 1 : -1;
        });
    },
    
    /**
     * Get random item from array
     */
    random: (arr) => {
        return arr[Math.floor(Math.random() * arr.length)];
    },
    
    /**
     * Chunk array into smaller arrays
     */
    chunk: (arr, size) => {
        const chunks = [];
        for (let i = 0; i < arr.length; i += size) {
            chunks.push(arr.slice(i, i + size));
        }
        return chunks;
    }
};

// File Utilities
const FileUtils = {
    /**
     * Format file size
     */
    formatSize: (bytes) => {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },
    
    /**
     * Get file extension
     */
    getExtension: (filename) => {
        return filename.split('.').pop().toLowerCase();
    },
    
    /**
     * Validate file type
     */
    isValidType: (filename, allowedTypes) => {
        const extension = FileUtils.getExtension(filename);
        return allowedTypes.includes(extension);
    },
    
    /**
     * Download file
     */
    download: (content, filename, mimeType = 'text/plain') => {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
};

// Validation Utilities
const ValidationUtils = {
    /**
     * Validate email address
     */
    email: (email) => REGEX_PATTERNS.email.test(email),
    
    /**
     * Validate URL
     */
    url: (url) => REGEX_PATTERNS.url.test(url),
    
    /**
     * Validate required field
     */
    required: (value) => value !== null && value !== undefined && value !== '',
    
    /**
     * Validate minimum length
     */
    minLength: (value, min) => value && value.length >= min,
    
    /**
     * Validate maximum length
     */
    maxLength: (value, max) => !value || value.length <= max,
    
    /**
     * Validate number range
     */
    range: (value, min, max) => {
        const num = parseFloat(value);
        return !isNaN(num) && num >= min && num <= max;
    }
};

// Performance Utilities
const PerformanceUtils = {
    /**
     * Debounce function calls
     */
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    /**
     * Throttle function calls
     */
    throttle: (func, limit) => {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    /**
     * Measure execution time
     */
    measure: (name, func) => {
        const start = performance.now();
        const result = func();
        const end = performance.now();
        console.log(`${name} took ${end - start} milliseconds`);
        return result;
    }
};

// Make utilities available globally
window.DOM = DOM;
window.DateUtils = DateUtils;
window.NumberUtils = NumberUtils;
window.StringUtils = StringUtils;
window.ArrayUtils = ArrayUtils;
window.FileUtils = FileUtils;
window.ValidationUtils = ValidationUtils;
window.PerformanceUtils = PerformanceUtils;

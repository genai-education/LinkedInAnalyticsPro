/**
 * LinkedIn Analytics Pro - Storage Manager
 * Handles local storage operations with compression and validation
 */

class StorageManager {
    constructor() {
        this.isAvailable = this.checkAvailability();
        this.compressionEnabled = true;
        this.encryptionEnabled = false; // For future implementation
    }

    /**
     * Check if localStorage is available
     */
    checkAvailability() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            console.warn('localStorage is not available:', e);
            return false;
        }
    }

    /**
     * Get storage usage information
     */
    getUsage() {
        if (!this.isAvailable) return { used: 0, available: 0, percentage: 0 };

        let used = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                used += localStorage[key].length + key.length;
            }
        }

        // Estimate available space (most browsers have ~5-10MB limit)
        const estimated = 5 * 1024 * 1024; // 5MB
        const percentage = (used / estimated) * 100;

        return {
            used,
            available: estimated - used,
            percentage: Math.min(percentage, 100)
        };
    }

    /**
     * Compress data using simple string compression
     */
    compress(data) {
        if (!this.compressionEnabled) return data;
        
        try {
            // Simple LZ-string like compression
            const json = JSON.stringify(data);
            return this.simpleCompress(json);
        } catch (e) {
            console.warn('Compression failed:', e);
            return JSON.stringify(data);
        }
    }

    /**
     * Decompress data
     */
    decompress(compressedData) {
        if (!this.compressionEnabled) return compressedData;
        
        try {
            const decompressed = this.simpleDecompress(compressedData);
            return JSON.parse(decompressed);
        } catch (e) {
            console.warn('Decompression failed, trying direct parse:', e);
            try {
                return JSON.parse(compressedData);
            } catch (e2) {
                console.error('Data parsing failed:', e2);
                return null;
            }
        }
    }

    /**
     * Simple string compression algorithm
     */
    simpleCompress(str) {
        const dict = {};
        const data = str.split('');
        const result = [];
        let dictSize = 256;
        let w = '';

        for (let i = 0; i < data.length; i++) {
            const c = data[i];
            const wc = w + c;
            
            if (dict[wc]) {
                w = wc;
            } else {
                result.push(dict[w] || w.charCodeAt(0));
                dict[wc] = dictSize++;
                w = c;
            }
        }
        
        if (w) {
            result.push(dict[w] || w.charCodeAt(0));
        }
        
        return JSON.stringify(result);
    }

    /**
     * Simple string decompression algorithm
     */
    simpleDecompress(compressedStr) {
        try {
            const data = JSON.parse(compressedStr);
            const dict = {};
            let dictSize = 256;
            let w = String.fromCharCode(data[0]);
            let result = w;

            for (let i = 1; i < data.length; i++) {
                const k = data[i];
                let entry;
                
                if (dict[k]) {
                    entry = dict[k];
                } else if (k === dictSize) {
                    entry = w + w.charAt(0);
                } else {
                    entry = String.fromCharCode(k);
                }
                
                result += entry;
                dict[dictSize++] = w + entry.charAt(0);
                w = entry;
            }
            
            return result;
        } catch (e) {
            return compressedStr;
        }
    }

    /**
     * Set item in storage
     */
    setItem(key, value, options = {}) {
        if (!this.isAvailable) {
            console.warn('Storage not available');
            return false;
        }

        try {
            const data = {
                value: value,
                timestamp: Date.now(),
                expires: options.expires || null,
                compressed: this.compressionEnabled,
                version: APP_CONFIG.version
            };

            const serialized = this.compress(data);
            localStorage.setItem(key, serialized);
            
            // Check if we're approaching storage limits
            const usage = this.getUsage();
            if (usage.percentage > 80) {
                console.warn('Storage usage is high:', usage.percentage + '%');
                this.cleanup();
            }

            return true;
        } catch (e) {
            if (e.name === 'QuotaExceededError') {
                console.error('Storage quota exceeded');
                this.cleanup();
                // Try again after cleanup
                try {
                    const data = { value, timestamp: Date.now() };
                    localStorage.setItem(key, this.compress(data));
                    return true;
                } catch (e2) {
                    console.error('Storage failed even after cleanup:', e2);
                    return false;
                }
            }
            console.error('Storage error:', e);
            return false;
        }
    }

    /**
     * Get item from storage
     */
    getItem(key, defaultValue = null) {
        if (!this.isAvailable) return defaultValue;

        try {
            const serialized = localStorage.getItem(key);
            if (!serialized) return defaultValue;

            const data = this.decompress(serialized);
            if (!data) return defaultValue;

            // Check expiration
            if (data.expires && Date.now() > data.expires) {
                this.removeItem(key);
                return defaultValue;
            }

            return data.value;
        } catch (e) {
            console.error('Error retrieving from storage:', e);
            return defaultValue;
        }
    }

    /**
     * Remove item from storage
     */
    removeItem(key) {
        if (!this.isAvailable) return false;

        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Error removing from storage:', e);
            return false;
        }
    }

    /**
     * Clear all storage
     */
    clear() {
        if (!this.isAvailable) return false;

        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Error clearing storage:', e);
            return false;
        }
    }

    /**
     * Get all keys
     */
    getAllKeys() {
        if (!this.isAvailable) return [];

        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            keys.push(localStorage.key(i));
        }
        return keys;
    }

    /**
     * Cleanup expired and old data
     */
    cleanup() {
        if (!this.isAvailable) return;

        const now = Date.now();
        const keysToRemove = [];

        // Find expired items
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            try {
                const serialized = localStorage.getItem(key);
                const data = this.decompress(serialized);
                
                if (data && data.expires && now > data.expires) {
                    keysToRemove.push(key);
                }
            } catch (e) {
                // If we can't parse the data, it's probably corrupted
                keysToRemove.push(key);
            }
        }

        // Remove expired items
        keysToRemove.forEach(key => {
            try {
                localStorage.removeItem(key);
            } catch (e) {
                console.error('Error removing expired item:', key, e);
            }
        });

        console.log(`Cleaned up ${keysToRemove.length} expired items`);
    }

    /**
     * Export all data
     */
    exportData() {
        if (!this.isAvailable) return null;

        const exportData = {};
        const keys = this.getAllKeys();

        keys.forEach(key => {
            try {
                const value = this.getItem(key);
                if (value !== null) {
                    exportData[key] = value;
                }
            } catch (e) {
                console.warn('Error exporting key:', key, e);
            }
        });

        return {
            data: exportData,
            timestamp: Date.now(),
            version: APP_CONFIG.version
        };
    }

    /**
     * Import data
     */
    importData(importData) {
        if (!this.isAvailable || !importData || !importData.data) {
            return false;
        }

        try {
            Object.entries(importData.data).forEach(([key, value]) => {
                this.setItem(key, value);
            });
            return true;
        } catch (e) {
            console.error('Error importing data:', e);
            return false;
        }
    }

    /**
     * Get cache with TTL
     */
    getCache(key, ttl = APP_CONFIG.cache.duration) {
        const data = this.getItem(key);
        if (!data || !data.timestamp) return null;

        const age = Date.now() - data.timestamp;
        if (age > ttl) {
            this.removeItem(key);
            return null;
        }

        return data.value;
    }

    /**
     * Set cache with TTL
     */
    setCache(key, value, ttl = APP_CONFIG.cache.duration) {
        const expires = Date.now() + ttl;
        return this.setItem(key, {
            value: value,
            timestamp: Date.now()
        }, { expires });
    }
}

// Create global instance
const Storage = new StorageManager();

// Make available globally
window.Storage = Storage;
window.StorageManager = StorageManager;

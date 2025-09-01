/**
 * LinkedIn Analytics Pro - Constants
 * Global constants and configuration values
 */

// Application Configuration
const APP_CONFIG = {
    name: 'LinkedIn Analytics Pro',
    version: '1.0.0',
    author: 'LinkedIn Analytics Pro Team',
    description: 'AI-Powered Business Intelligence for LinkedIn',
    
    // Storage keys
    storage: {
        userData: 'linkedin_analytics_user_data',
        settings: 'linkedin_analytics_settings',
        cache: 'linkedin_analytics_cache',
        lastUpdate: 'linkedin_analytics_last_update'
    },
    
    // Cache configuration
    cache: {
        duration: 4 * 60 * 60 * 1000, // 4 hours in milliseconds
        maxSize: 10 * 1024 * 1024, // 10MB in bytes
        cleanupInterval: 24 * 60 * 60 * 1000 // 24 hours
    },
    
    // Chart configuration
    charts: {
        defaultHeight: 300,
        colors: {
            primary: '#0A66C2',
            secondary: '#059669',
            warning: '#D97706',
            danger: '#DC2626',
            success: '#059669',
            info: '#0284C7',
            gradient: ['#0A66C2', '#378FE9', '#70B5F9', '#059669', '#10B981'],
            // Tab-specific color schemes
            competitors: ['#0A66C2', '#378FE9', '#70B5F9'],
            audience: ['#1E40AF', '#3B82F6', '#60A5FA'],
            contentAI: ['#7C3AED', '#A855F7', '#C084FC'],
            reports: ['#059669', '#10B981', '#34D399']
        },
        animation: {
            duration: 750,
            easing: 'easeInOutQuart'
        }
    }
};

// LinkedIn Data Types and File Mappings
const LINKEDIN_DATA_TYPES = {
    connections: {
        filename: 'Connections.csv',
        displayName: 'Connections',
        description: 'Your 1st degree LinkedIn connections',
        required: true,
        columns: ['First Name', 'Last Name', 'Email Address', 'Company', 'Position', 'Connected On']
    },
    profile: {
        filename: 'Profile.csv',
        displayName: 'Profile Information',
        description: 'Your LinkedIn profile data',
        required: false,
        columns: ['First Name', 'Last Name', 'Headline', 'Summary', 'Industry', 'Location']
    },
    posts: {
        filename: 'Posts.csv',
        displayName: 'Posts & Shares',
        description: 'Your LinkedIn posts and shares',
        required: false,
        columns: ['Date', 'Content', 'Link', 'Type']
    },
    reactions: {
        filename: 'Reactions.csv',
        displayName: 'Reactions',
        description: 'Posts you\'ve reacted to',
        required: false,
        columns: ['Date', 'Type', 'Link']
    },
    messages: {
        filename: 'Messages.csv',
        displayName: 'Messages',
        description: 'Your LinkedIn messages',
        required: false,
        columns: ['Date', 'From', 'To', 'Subject', 'Content']
    },
    invitations: {
        filename: 'Invitations.csv',
        displayName: 'Invitations',
        description: 'Connection invitations sent and received',
        required: false,
        columns: ['Date', 'Direction', 'From', 'To', 'Message']
    },
    endorsements: {
        filename: 'Endorsements.csv',
        displayName: 'Endorsements',
        description: 'Skills endorsements given and received',
        required: false,
        columns: ['Date', 'Skill', 'From', 'To']
    },
    recommendations: {
        filename: 'Recommendations.csv',
        displayName: 'Recommendations',
        description: 'Recommendations given and received',
        required: false,
        columns: ['Date', 'Type', 'From', 'To', 'Content']
    }
};

// Metric Definitions
const METRICS = {
    engagement: {
        name: 'Engagement Rate',
        description: 'Average engagement rate across all posts',
        format: 'percentage',
        icon: 'heart',
        color: 'primary'
    },
    reach: {
        name: 'Total Reach',
        description: 'Total number of people reached',
        format: 'number',
        icon: 'eye',
        color: 'info'
    },
    connections: {
        name: 'Total Connections',
        description: 'Number of 1st degree connections',
        format: 'number',
        icon: 'users',
        color: 'success'
    },
    posts: {
        name: 'Total Posts',
        description: 'Number of posts published',
        format: 'number',
        icon: 'edit',
        color: 'secondary'
    },
    growth: {
        name: 'Network Growth',
        description: 'Connection growth rate',
        format: 'percentage',
        icon: 'trending-up',
        color: 'success'
    },
    messages: {
        name: 'Messages Sent',
        description: 'Total messages sent',
        format: 'number',
        icon: 'message-circle',
        color: 'info'
    }
};

// AI Analysis Configuration
const AI_CONFIG = {
    // Content analysis parameters
    content: {
        maxLength: 3000,
        minLength: 50,
        optimalLength: 150,
        hashtagLimit: 5,
        mentionLimit: 3
    },
    
    // Engagement prediction factors
    engagement: {
        timeFactors: {
            morning: 1.2,    // 8-10 AM
            lunch: 0.8,      // 12-2 PM
            evening: 1.1,    // 5-7 PM
            night: 0.6       // 8 PM - 6 AM
        },
        dayFactors: {
            monday: 0.9,
            tuesday: 1.1,
            wednesday: 1.2,
            thursday: 1.1,
            friday: 0.8,
            saturday: 0.6,
            sunday: 0.7
        },
        contentTypes: {
            text: 1.0,
            image: 1.3,
            video: 1.8,
            carousel: 1.5,
            poll: 1.4,
            article: 1.1
        }
    },
    
    // Recommendation priorities
    recommendations: {
        high: {
            threshold: 0.8,
            color: 'danger',
            icon: 'alert-circle'
        },
        medium: {
            threshold: 0.5,
            color: 'warning',
            icon: 'info'
        },
        low: {
            threshold: 0.2,
            color: 'success',
            icon: 'check-circle'
        }
    }
};

// Date and Time Utilities
const DATE_FORMATS = {
    display: 'MMM dd, yyyy',
    chart: 'MMM dd',
    iso: 'yyyy-MM-dd',
    timestamp: 'yyyy-MM-dd HH:mm:ss'
};

const TIME_PERIODS = {
    day: {
        label: '24 Hours',
        value: 1,
        unit: 'day'
    },
    week: {
        label: '7 Days',
        value: 7,
        unit: 'day'
    },
    month: {
        label: '30 Days',
        value: 30,
        unit: 'day'
    },
    quarter: {
        label: '3 Months',
        value: 90,
        unit: 'day'
    },
    year: {
        label: '12 Months',
        value: 365,
        unit: 'day'
    }
};

// Export Formats
const EXPORT_FORMATS = {
    csv: {
        name: 'CSV',
        extension: '.csv',
        mimeType: 'text/csv',
        description: 'Comma-separated values for spreadsheet applications'
    },
    json: {
        name: 'JSON',
        extension: '.json',
        mimeType: 'application/json',
        description: 'JavaScript Object Notation for developers'
    },
    pdf: {
        name: 'PDF',
        extension: '.pdf',
        mimeType: 'application/pdf',
        description: 'Portable Document Format for reports'
    }
};

// Error Messages
const ERROR_MESSAGES = {
    fileUpload: {
        invalidFormat: 'Please upload only CSV files.',
        fileTooLarge: 'File size exceeds the maximum limit of 10MB.',
        parseError: 'Unable to parse the CSV file. Please check the format.',
        noData: 'The uploaded file contains no data.',
        missingColumns: 'Required columns are missing from the file.'
    },
    dataProcessing: {
        invalidData: 'The data format is invalid or corrupted.',
        processingFailed: 'Failed to process the data. Please try again.',
        insufficientData: 'Insufficient data for analysis. Please upload more files.'
    },
    network: {
        offline: 'You are currently offline. Some features may not work.',
        timeout: 'Request timed out. Please check your connection.',
        serverError: 'Server error occurred. Please try again later.'
    },
    storage: {
        quotaExceeded: 'Storage quota exceeded. Please clear some data.',
        accessDenied: 'Unable to access local storage.',
        corruptedData: 'Stored data is corrupted and will be reset.'
    }
};

// Success Messages
const SUCCESS_MESSAGES = {
    dataImport: 'Data imported successfully! Your analytics are ready.',
    dataExport: 'Report exported successfully!',
    settingsSaved: 'Settings saved successfully!',
    dataRefresh: 'Data refreshed successfully!'
};

// API Endpoints (for future server integration)
const API_ENDPOINTS = {
    base: 'https://api.linkedinanalyticspro.com/v1',
    auth: '/auth',
    data: '/data',
    analytics: '/analytics',
    export: '/export',
    ai: '/ai'
};

// Regular Expressions
const REGEX_PATTERNS = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    url: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
    hashtag: /#[a-zA-Z0-9_]+/g,
    mention: /@[a-zA-Z0-9_]+/g,
    linkedinUrl: /^https?:\/\/(www\.)?linkedin\.com\/.+$/
};

// Feature Flags
const FEATURE_FLAGS = {
    aiRecommendations: true,
    competitorAnalysis: true,
    exportToPdf: true,
    darkMode: false,
    betaFeatures: false,
    analytics: true
};

// Browser Compatibility
const BROWSER_SUPPORT = {
    chrome: 90,
    firefox: 88,
    safari: 14,
    edge: 90
};

// Performance Thresholds
const PERFORMANCE_THRESHOLDS = {
    loadTime: 3000,        // 3 seconds
    chartRender: 1000,     // 1 second
    dataProcess: 5000,     // 5 seconds
    exportGenerate: 10000  // 10 seconds
};

// Make constants available globally
window.APP_CONFIG = APP_CONFIG;
window.LINKEDIN_DATA_TYPES = LINKEDIN_DATA_TYPES;
window.METRICS = METRICS;
window.AI_CONFIG = AI_CONFIG;
window.DATE_FORMATS = DATE_FORMATS;
window.TIME_PERIODS = TIME_PERIODS;
window.EXPORT_FORMATS = EXPORT_FORMATS;
window.ERROR_MESSAGES = ERROR_MESSAGES;
window.SUCCESS_MESSAGES = SUCCESS_MESSAGES;
window.API_ENDPOINTS = API_ENDPOINTS;
window.REGEX_PATTERNS = REGEX_PATTERNS;
window.FEATURE_FLAGS = FEATURE_FLAGS;
window.BROWSER_SUPPORT = BROWSER_SUPPORT;
window.PERFORMANCE_THRESHOLDS = PERFORMANCE_THRESHOLDS;

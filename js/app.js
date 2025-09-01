/**
 * LinkedIn Analytics Pro - Main Application
 * Core application logic and initialization
 */

class LinkedInAnalyticsPro {
    constructor() {
        this.data = {
            connections: [],
            posts: [],
            reactions: [],
            messages: [],
            profile: null
        };
        this.currentTab = 'dashboard';
        this.isInitialized = false;
        this.hasData = false;
        
        this.init();
    }

    /**
     * Initialize the application
     */
    async init() {
        try {
            console.log('Initializing LinkedIn Analytics Pro...');
            
            // Check browser compatibility
            this.checkBrowserCompatibility();
            
            // Load saved data
            await this.loadSavedData();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Initialize UI
            this.initializeUI();
            
            // Hide loading screen
            this.hideLoadingScreen();

            // Check if first time user
            this.checkFirstTimeUser();

            this.isInitialized = true;
            console.log('LinkedIn Analytics Pro initialized successfully');
            
        } catch (error) {
            console.error('Failed to initialize application:', error);
            this.showError('Failed to initialize application. Please refresh the page.');
        }
    }

    /**
     * Check browser compatibility
     */
    checkBrowserCompatibility() {
        const features = {
            localStorage: typeof Storage !== 'undefined',
            fileReader: typeof FileReader !== 'undefined',
            fetch: typeof fetch !== 'undefined',
            promises: typeof Promise !== 'undefined',
            es6: typeof Symbol !== 'undefined'
        };

        const unsupported = Object.entries(features)
            .filter(([feature, supported]) => !supported)
            .map(([feature]) => feature);

        if (unsupported.length > 0) {
            const message = `Your browser doesn't support required features: ${unsupported.join(', ')}. Please use a modern browser.`;
            this.showError(message);
            throw new Error(message);
        }
    }

    /**
     * Load saved data from storage
     */
    async loadSavedData() {
        try {
            const savedData = Storage.getItem(APP_CONFIG.storage.userData);
            if (savedData) {
                this.data = { ...this.data, ...savedData };
                this.hasData = this.checkHasData();
                console.log('Loaded saved data:', Object.keys(savedData));
            }
        } catch (error) {
            console.warn('Failed to load saved data:', error);
        }
    }

    /**
     * Check if we have sufficient data
     */
    checkHasData() {
        return this.data.connections.length > 0 || 
               this.data.posts.length > 0 || 
               this.data.messages.length > 0;
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Navigation
        DOM.queryAll('.nav-item').forEach(item => {
            DOM.on(item, 'click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });

        // File upload
        const fileInput = DOM.get('file-input');
        const fileUpload = DOM.get('file-upload');
        const uploadBtn = DOM.query('.upload-btn');

        if (fileInput && fileUpload && uploadBtn) {
            DOM.on(uploadBtn, 'click', () => fileInput.click());
            DOM.on(fileInput, 'change', (e) => this.handleFileSelect(e));
            
            // Drag and drop
            DOM.on(fileUpload, 'dragover', (e) => {
                e.preventDefault();
                fileUpload.classList.add('dragover');
            });
            
            DOM.on(fileUpload, 'dragleave', () => {
                fileUpload.classList.remove('dragover');
            });
            
            DOM.on(fileUpload, 'drop', (e) => {
                e.preventDefault();
                fileUpload.classList.remove('dragover');
                this.handleFileSelect(e);
            });
        }

        // Process data button
        const processBtn = DOM.get('process-data');
        if (processBtn) {
            DOM.on(processBtn, 'click', () => this.processUploadedData());
        }

        // Demo data button
        const demoBtn = DOM.get('load-demo');
        if (demoBtn) {
            DOM.on(demoBtn, 'click', () => this.loadDemoData());
        }

        // Header actions
        const refreshBtn = DOM.get('refresh-data');
        const exportBtn = DOM.get('export-data');
        const settingsBtn = DOM.get('settings-btn');

        if (refreshBtn) {
            DOM.on(refreshBtn, 'click', () => this.refreshData());
        }

        if (exportBtn) {
            DOM.on(exportBtn, 'click', () => this.exportData());
        }

        if (settingsBtn) {
            DOM.on(settingsBtn, 'click', () => this.showSettings());
        }

        // Modal close
        const modalClose = DOM.query('.modal-close');
        if (modalClose) {
            DOM.on(modalClose, 'click', () => this.hideModal());
        }

        // Keyboard shortcuts
        DOM.on(document, 'keydown', (e) => this.handleKeyboard(e));

        // Window events
        DOM.on(window, 'beforeunload', () => this.saveData());
        DOM.on(window, 'resize', PerformanceUtils.debounce(() => this.handleResize(), 250));
    }

    /**
     * Initialize UI based on data availability
     */
    initializeUI() {
        if (this.hasData) {
            this.showDashboard();
        } else {
            this.showDataImport();
        }
    }

    /**
     * Hide loading screen
     */
    hideLoadingScreen() {
        const loadingScreen = DOM.get('loading-screen');
        const app = DOM.get('app');
        
        if (loadingScreen && app) {
            setTimeout(() => {
                DOM.hide(loadingScreen);
                DOM.show(app);
            }, 1000); // Show loading for at least 1 second
        }
    }

    /**
     * Show data import screen
     */
    showDataImport() {
        // Show data import section
        const dataImport = DOM.get('data-import');
        if (dataImport) {
            dataImport.classList.remove('hidden');
            dataImport.style.display = 'block';
        }

        // Hide all tab contents
        DOM.queryAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
            content.style.display = 'none';
        });

        // Hide navigation when showing data import
        const navigation = document.querySelector('.navigation');
        if (navigation) {
            navigation.style.display = 'none';
        }

        // Reset data state
        this.hasData = false;
    }

    /**
     * Show dashboard
     */
    showDashboard() {
        // Hide data import section
        const dataImport = DOM.get('data-import');
        if (dataImport) {
            dataImport.classList.add('hidden');
            dataImport.style.display = 'none';
        }

        // Show navigation
        const navigation = document.querySelector('.navigation');
        if (navigation) {
            navigation.style.display = '';
            navigation.classList.remove('hidden');
        }

        // Switch to dashboard tab
        this.switchTab('dashboard');
    }

    /**
     * Switch between tabs
     */
    switchTab(tabName) {
        // Update navigation
        DOM.queryAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const activeTab = DOM.query(`[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Hide all tab contents
        DOM.queryAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
            content.style.display = 'none';
        });

        // Show selected tab content
        const tabContent = DOM.get(`${tabName}-content`);
        if (tabContent) {
            // Ensure the element is visible by removing hidden class and setting display
            tabContent.classList.remove('hidden');
            tabContent.style.display = 'block';

            // Load tab content if not already loaded
            this.loadTabContent(tabName);
        } else {
            console.error(`Tab content element not found: ${tabName}-content`);
        }

        this.currentTab = tabName;
    }

    /**
     * Load content for specific tab
     */
    loadTabContent(tabName) {
        // Ensure we have data to render
        if (!this.data || !this.hasData) {
            console.warn('No data available for rendering');
            this.showNoDataMessage(tabName);
            return;
        }

        console.log(`Loading tab content for: ${tabName}`, {
            hasData: this.hasData,
            dataKeys: Object.keys(this.data),
            connectionsCount: this.data.connections?.length || 0,
            postsCount: this.data.posts?.length || 0
        });

        switch (tabName) {
            case 'dashboard':
                if (window.dashboard) {
                    console.log('Rendering dashboard with data:', this.data);
                    window.dashboard.render(this.data);
                } else {
                    console.error('Dashboard component not found');
                    this.showComponentError(tabName, 'Dashboard component not loaded');
                }
                break;
            case 'competitors':
                if (window.competitors) {
                    window.competitors.render(this.data);
                } else {
                    console.error('Competitors component not found');
                    this.showComponentError(tabName, 'Competitors component not loaded');
                }
                break;
            case 'audience':
                if (window.audience) {
                    window.audience.render(this.data);
                } else {
                    console.error('Audience component not found');
                    this.showComponentError(tabName, 'Audience component not loaded');
                }
                break;
            case 'content':
                if (window.contentAI) {
                    window.contentAI.render(this.data);
                } else {
                    console.error('ContentAI component not found');
                    this.showComponentError(tabName, 'ContentAI component not loaded');
                }
                break;
            case 'reports':
                if (window.reports) {
                    window.reports.render(this.data);
                } else {
                    console.error('Reports component not found');
                    this.showComponentError(tabName, 'Reports component not loaded');
                }
                break;
        }
    }

    /**
     * Handle file selection
     */
    async handleFileSelect(event) {
        const files = event.target?.files || event.dataTransfer?.files;
        if (!files || files.length === 0) return;

        const fileList = DOM.get('file-list');
        const processBtn = DOM.get('process-data');

        // Show file list
        DOM.show(fileList);
        fileList.innerHTML = '';

        // Process each file
        for (const file of files) {
            const fileItem = this.createFileItem(file);
            fileList.appendChild(fileItem);
        }

        // Enable process button
        if (processBtn) {
            processBtn.disabled = false;
        }

        // Store files for processing
        this.uploadedFiles = Array.from(files);
    }

    /**
     * Create file item element
     */
    createFileItem(file) {
        const item = DOM.create('div', { className: 'file-item' });
        
        const info = DOM.create('div', { className: 'file-info' });
        info.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
            </svg>
            <div>
                <div class="file-name">${file.name}</div>
                <div class="file-size">${FileUtils.formatSize(file.size)}</div>
            </div>
        `;

        const removeBtn = DOM.create('button', { 
            className: 'file-remove',
            innerHTML: '×'
        });
        
        DOM.on(removeBtn, 'click', () => {
            item.remove();
            this.uploadedFiles = this.uploadedFiles.filter(f => f !== file);
            
            if (this.uploadedFiles.length === 0) {
                DOM.hide('file-list');
                const processBtn = DOM.get('process-data');
                if (processBtn) processBtn.disabled = true;
            }
        });

        item.appendChild(info);
        item.appendChild(removeBtn);
        
        return item;
    }

    /**
     * Process uploaded data
     */
    async processUploadedData() {
        if (!this.uploadedFiles || this.uploadedFiles.length === 0) {
            this.showError('No files selected for processing.');
            return;
        }

        try {
            this.showProcessingIndicator();

            // Parse CSV files
            const results = await csvParser.parseFiles(this.uploadedFiles);
            
            // Process results
            let hasValidData = false;
            for (const result of results) {
                if (result.success && result.validation.valid) {
                    this.processDataByType(result);
                    hasValidData = true;
                }
            }

            if (!hasValidData) {
                throw new Error('No valid data found in uploaded files.');
            }

            // Save data
            this.saveData();
            this.hasData = true;

            // Show success and switch to dashboard
            this.showSuccess(SUCCESS_MESSAGES.dataImport);
            this.showDashboard();

        } catch (error) {
            console.error('Data processing error:', error);
            this.showError(error.message || 'Failed to process uploaded data.');
        } finally {
            this.hideProcessingIndicator();
        }
    }

    /**
     * Process data by detected type
     */
    processDataByType(result) {
        const { dataType, data } = result;
        
        switch (dataType) {
            case 'connections':
                this.data.connections = data;
                break;
            case 'posts':
                this.data.posts = data;
                break;
            case 'reactions':
                this.data.reactions = data;
                break;
            case 'messages':
                this.data.messages = data;
                break;
            case 'profile':
                this.data.profile = data[0]; // Profile is usually single record
                break;
            default:
                console.warn('Unknown data type:', dataType);
        }
    }

    /**
     * Load demo data
     */
    async loadDemoData() {
        try {
            this.showProcessingIndicator();

            // Generate demo data
            if (window.DemoData) {
                const rawDemoData = window.DemoData.generate();
                console.log('Generated demo data:', rawDemoData);

                // Store raw demo data
                this.data = rawDemoData;
                this.hasData = true;
                this.saveData();

                this.showSuccess('Demo data loaded successfully!');
                this.showDashboard();
            } else {
                throw new Error('Demo data generator not available');
            }
        } catch (error) {
            console.error('Demo data loading error:', error);
            this.showError('Failed to load demo data.');
        } finally {
            this.hideProcessingIndicator();
        }
    }

    /**
     * Save data to storage
     */
    saveData() {
        try {
            Storage.setItem(APP_CONFIG.storage.userData, this.data);
            Storage.setItem(APP_CONFIG.storage.lastUpdate, Date.now());
        } catch (error) {
            console.error('Failed to save data:', error);
        }
    }

    /**
     * Refresh data
     */
    refreshData() {
        // Reload current tab content
        this.loadTabContent(this.currentTab);
        this.showSuccess(SUCCESS_MESSAGES.dataRefresh);
    }

    /**
     * Export data
     */
    exportData() {
        if (window.reports) {
            window.reports.exportReport();
        }
    }

    /**
     * Show settings modal
     */
    showSettings() {
        const modal = DOM.get('settings-modal');
        if (modal) {
            DOM.show(modal);
        }
    }

    /**
     * Hide modal
     */
    hideModal() {
        DOM.queryAll('.modal').forEach(modal => {
            DOM.hide(modal);
        });
    }

    /**
     * Handle keyboard shortcuts
     */
    handleKeyboard(event) {
        // Escape key closes modals
        if (event.key === 'Escape') {
            this.hideModal();
        }
        
        // Ctrl/Cmd + R refreshes data
        if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
            event.preventDefault();
            this.refreshData();
        }
    }

    /**
     * Handle window resize
     */
    handleResize() {
        // Trigger chart resize if needed
        if (window.chartRenderer && typeof window.chartRenderer.handleResize === 'function') {
            window.chartRenderer.handleResize();
        }
    }

    /**
     * Show processing indicator
     */
    showProcessingIndicator() {
        // Implementation for showing loading state
        console.log('Processing...');
    }

    /**
     * Hide processing indicator
     */
    hideProcessingIndicator() {
        // Implementation for hiding loading state
        console.log('Processing complete');
    }

    /**
     * Show success message
     */
    showSuccess(message) {
        console.log('Success:', message);
        // TODO: Implement toast notification
    }

    /**
     * Show error message
     */
    showError(message) {
        console.error('Error:', message);
        // TODO: Implement toast notification
    }

    /**
     * Show no data message for a specific tab
     */
    showNoDataMessage(tabName) {
        const tabContent = DOM.get(`${tabName}-content`);
        if (tabContent) {
            tabContent.innerHTML = `
                <div class="error-state">
                    <h3>No Data Available</h3>
                    <p>Please load your LinkedIn data or demo data to view ${tabName} analytics.</p>
                    <button class="btn btn-primary" onclick="app.showDataImport()">Import Data</button>
                    <button class="btn btn-secondary" onclick="app.loadDemoData()">Load Demo Data</button>
                </div>
            `;
        }
    }

    /**
     * Show component error message
     */
    showComponentError(tabName, message) {
        const tabContent = DOM.get(`${tabName}-content`);
        if (tabContent) {
            tabContent.innerHTML = `
                <div class="error-state">
                    <h3>Component Error</h3>
                    <p>${message}</p>
                    <p>Please refresh the page to reload all components.</p>
                    <button class="btn btn-primary" onclick="location.reload()">Refresh Page</button>
                </div>
            `;
        }
    }

    /**
     * Show tutorial
     */
    showTutorial() {
        if (window.Tutorial && window.tutorial) {
            const steps = Tutorial.createFeatureIntro();
            tutorial.start(steps, {
                onComplete: () => {
                    this.showSuccess('Tutorial completed! You\'re ready to explore LinkedIn Analytics Pro.');
                },
                onSkip: () => {
                    console.log('Tutorial skipped');
                }
            });
        }
    }

    /**
     * Show data import tutorial
     */
    showDataImportTutorial() {
        if (window.Tutorial && window.tutorial) {
            const steps = Tutorial.createDataImportTutorial();
            tutorial.start(steps, {
                onComplete: () => {
                    this.showSuccess('Ready to import your LinkedIn data!');
                },
                onSkip: () => {
                    console.log('Data import tutorial skipped');
                }
            });
        }
    }

    /**
     * Check if user is new and show tutorial
     */
    checkFirstTimeUser() {
        const hasSeenTutorial = Storage.getItem('linkedin_analytics_tutorial_seen');
        if (!hasSeenTutorial && !this.hasData) {
            // Show tutorial after a short delay
            setTimeout(() => {
                this.showTutorial();
                Storage.setItem('linkedin_analytics_tutorial_seen', true);
            }, 2000);
        }
    }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('Initializing LinkedIn Analytics Pro...');
        window.app = new LinkedInAnalyticsPro();
        console.log('LinkedIn Analytics Pro initialized successfully');
    } catch (error) {
        console.error('Failed to initialize LinkedIn Analytics Pro:', error);
        // Show error message to user
        const appElement = document.getElementById('app');
        if (appElement) {
            appElement.innerHTML = `
                <div class="error-state" style="padding: 2rem; text-align: center;">
                    <h2>Application Error</h2>
                    <p>Failed to initialize LinkedIn Analytics Pro: ${error.message}</p>
                    <button onclick="location.reload()" class="btn btn-primary">Reload Application</button>
                </div>
            `;
        }
    }
});

// Make app available globally
window.LinkedInAnalyticsPro = LinkedInAnalyticsPro;

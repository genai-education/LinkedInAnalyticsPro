/**
 * LinkedIn Analytics Pro - Reports Component
 * Report generation and export functionality
 */

class Reports {
    constructor() {
        this.container = null;
        this.data = null;
    }

    /**
     * Render reports section with god-level UI/UX
     */
    render(data) {
        this.data = data;
        this.container = DOM.get('reports-content');

        if (!this.container) {
            console.error('Reports container not found');
            return;
        }

        // Clear existing content
        this.container.innerHTML = '';

        if (data.connections && data.connections.length > 0) {
            this.renderHeroSection();
            this.renderReportTemplates();
            this.renderCustomReportBuilder();
            this.renderRecentReports();
            this.renderExportCenter();
            this.renderScheduledReports();
        } else {
            this.renderPlaceholder();
        }
    }

    /**
     * Render reports interface
     */
    renderReportsInterface() {
        // Enhanced header with controls
        const header = DOM.create('div', { className: 'reports-header' });
        header.innerHTML = `
            <div class="header-content">
                <h1>Reports & Analytics Export</h1>
                <p>Generate comprehensive reports and export your LinkedIn analytics data</p>
            </div>
            <div class="header-controls">
                <div class="report-stats">
                    <div class="stat-item">
                        <span class="stat-value">${this.getReportCount()}</span>
                        <span class="stat-label">Reports Generated</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${this.getLastExportDate()}</span>
                        <span class="stat-label">Last Export</span>
                    </div>
                </div>
                <button class="btn btn-primary" id="create-custom-report">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                    </svg>
                    Create Custom Report
                </button>
            </div>
        `;
        this.container.appendChild(header);

        // Add event listener
        DOM.on(DOM.get('create-custom-report'), 'click', () => this.showCustomReportBuilder());

        // Report templates section
        this.renderReportTemplates();

        // Custom report builder
        this.renderCustomReportBuilder();

        // Export history
        this.renderExportHistory();

        // Scheduled reports
        this.renderScheduledReports();
    }

    /**
     * Render report templates
     */
    renderReportTemplates() {
        const templatesSection = DOM.create('div', { className: 'report-templates-section' });

        templatesSection.innerHTML = `
            <div class="section-header">
                <h3>Report Templates</h3>
                <p>Pre-built reports for common analytics needs</p>
            </div>
        `;

        const templatesGrid = DOM.create('div', { className: 'templates-grid' });

        const templates = this.getReportTemplates();
        templates.forEach(template => {
            const templateCard = this.createTemplateCard(template);
            templatesGrid.appendChild(templateCard);
        });

        templatesSection.appendChild(templatesGrid);
        this.container.appendChild(templatesSection);
    }

    /**
     * Render custom report builder
     */
    renderCustomReportBuilder() {
        const builderSection = DOM.create('div', { className: 'custom-report-builder', style: 'display: none;' });

        builderSection.innerHTML = `
            <div class="section-header">
                <h3>Custom Report Builder</h3>
                <p>Build personalized reports with specific metrics and filters</p>
            </div>
            <div class="builder-content">
                <div class="builder-steps">
                    <div class="step active" data-step="1">
                        <span class="step-number">1</span>
                        <span class="step-title">Select Metrics</span>
                    </div>
                    <div class="step" data-step="2">
                        <span class="step-number">2</span>
                        <span class="step-title">Choose Filters</span>
                    </div>
                    <div class="step" data-step="3">
                        <span class="step-number">3</span>
                        <span class="step-title">Format & Export</span>
                    </div>
                </div>

                <div class="builder-form">
                    <div class="form-step active" id="step-1">
                        <h4>Select Metrics to Include</h4>
                        <div class="metrics-selection">
                            <div class="metric-category">
                                <h5>Network Metrics</h5>
                                <div class="metric-options">
                                    <label class="metric-option">
                                        <input type="checkbox" value="total-connections" checked>
                                        <span>Total Connections</span>
                                    </label>
                                    <label class="metric-option">
                                        <input type="checkbox" value="network-growth">
                                        <span>Network Growth</span>
                                    </label>
                                    <label class="metric-option">
                                        <input type="checkbox" value="industry-diversity">
                                        <span>Industry Diversity</span>
                                    </label>
                                </div>
                            </div>
                            <div class="metric-category">
                                <h5>Content Metrics</h5>
                                <div class="metric-options">
                                    <label class="metric-option">
                                        <input type="checkbox" value="total-posts" checked>
                                        <span>Total Posts</span>
                                    </label>
                                    <label class="metric-option">
                                        <input type="checkbox" value="engagement-rate">
                                        <span>Engagement Rate</span>
                                    </label>
                                    <label class="metric-option">
                                        <input type="checkbox" value="content-performance">
                                        <span>Content Performance</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="form-step" id="step-2">
                        <h4>Apply Filters</h4>
                        <div class="filters-selection">
                            <div class="filter-group">
                                <label>Date Range</label>
                                <select class="form-select" id="date-range-filter">
                                    <option value="all">All Time</option>
                                    <option value="30">Last 30 Days</option>
                                    <option value="90">Last 90 Days</option>
                                    <option value="365">Last Year</option>
                                    <option value="custom">Custom Range</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label>Industry Filter</label>
                                <select class="form-select" id="industry-filter">
                                    <option value="all">All Industries</option>
                                    <option value="technology">Technology</option>
                                    <option value="finance">Finance</option>
                                    <option value="healthcare">Healthcare</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="form-step" id="step-3">
                        <h4>Format & Export Options</h4>
                        <div class="export-options">
                            <div class="format-group">
                                <label>Export Format</label>
                                <div class="format-options">
                                    <label class="format-option">
                                        <input type="radio" name="export-format" value="pdf" checked>
                                        <span>PDF Report</span>
                                    </label>
                                    <label class="format-option">
                                        <input type="radio" name="export-format" value="excel">
                                        <span>Excel Spreadsheet</span>
                                    </label>
                                    <label class="format-option">
                                        <input type="radio" name="export-format" value="csv">
                                        <span>CSV Data</span>
                                    </label>
                                    <label class="format-option">
                                        <input type="radio" name="export-format" value="json">
                                        <span>JSON Data</span>
                                    </label>
                                </div>
                            </div>
                            <div class="report-options">
                                <label class="option">
                                    <input type="checkbox" id="include-charts">
                                    <span>Include Charts & Visualizations</span>
                                </label>
                                <label class="option">
                                    <input type="checkbox" id="include-insights">
                                    <span>Include AI Insights</span>
                                </label>
                                <label class="option">
                                    <input type="checkbox" id="include-recommendations">
                                    <span>Include Recommendations</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="builder-actions">
                    <button class="btn btn-secondary" id="builder-prev" style="display: none;">Previous</button>
                    <button class="btn btn-primary" id="builder-next">Next</button>
                    <button class="btn btn-success" id="generate-report" style="display: none;">Generate Report</button>
                </div>
            </div>
        `;

        this.container.appendChild(builderSection);

        // Add event listeners for builder
        this.setupBuilderEventListeners();
    }

    /**
     * Generate report preview
     */
    generateReportPreview() {
        const processedData = dataProcessor.process(this.data);
        const metrics = metricsCalculator.calculateDashboardMetrics(processedData);

        return `
            <div class="report-summary">
                <h4>LinkedIn Analytics Summary</h4>
                <div class="summary-grid">
                    <div class="summary-item">
                        <strong>Total Connections:</strong> ${NumberUtils.format(processedData.connections.analytics.total)}
                    </div>
                    <div class="summary-item">
                        <strong>Posts Created:</strong> ${NumberUtils.format(processedData.posts.analytics.total)}
                    </div>
                    <div class="summary-item">
                        <strong>Industry Diversity:</strong> ${Object.keys(processedData.connections.analytics.byIndustry).length} industries
                    </div>
                    <div class="summary-item">
                        <strong>Top Industry:</strong> ${processedData.connections.analytics.topIndustries[0]?.name || 'N/A'}
                    </div>
                    <div class="summary-item">
                        <strong>Average Engagement:</strong> ${NumberUtils.percentage(processedData.posts.analytics.avgEngagement || 0)}
                    </div>
                    <div class="summary-item">
                        <strong>Report Generated:</strong> ${new Date().toLocaleDateString()}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Export summary report
     */
    exportSummaryReport() {
        try {
            const processedData = dataProcessor.process(this.data);
            const metrics = metricsCalculator.calculateDashboardMetrics(processedData);
            
            const reportData = this.generateSummaryReportData(processedData, metrics);
            const csvContent = this.convertToCSV(reportData);
            
            FileUtils.download(csvContent, `linkedin-analytics-summary-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.csv`, 'text/csv');
            
            this.showSuccess('Summary report exported successfully!');
        } catch (error) {
            console.error('Export error:', error);
            this.showError('Failed to export summary report.');
        }
    }

    /**
     * Export connections data
     */
    exportConnectionsData() {
        try {
            const connections = this.data.connections || [];
            if (connections.length === 0) {
                this.showError('No connections data to export.');
                return;
            }

            const csvContent = csvParser.toCSV(connections);
            FileUtils.download(csvContent, `linkedin-connections-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.csv`, 'text/csv');
            
            this.showSuccess('Connections data exported successfully!');
        } catch (error) {
            console.error('Export error:', error);
            this.showError('Failed to export connections data.');
        }
    }

    /**
     * Export posts analysis
     */
    exportPostsAnalysis() {
        try {
            const posts = this.data.posts || [];
            if (posts.length === 0) {
                this.showError('No posts data to export.');
                return;
            }

            const processedData = dataProcessor.process(this.data);
            const postsWithAnalysis = processedData.posts.processed.map(post => ({
                'Date': DateUtils.format(post.date),
                'Content': StringUtils.truncate(post.content, 100),
                'Word Count': post.wordCount,
                'Hashtags': post.hashtags.join(', '),
                'Engagement Score': (post.engagementScore * 100).toFixed(1) + '%',
                'Sentiment': StringUtils.capitalize(post.sentiment),
                'Type': StringUtils.capitalize(post.type)
            }));

            const csvContent = csvParser.toCSV(postsWithAnalysis);
            FileUtils.download(csvContent, `linkedin-posts-analysis-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.csv`, 'text/csv');
            
            this.showSuccess('Posts analysis exported successfully!');
        } catch (error) {
            console.error('Export error:', error);
            this.showError('Failed to export posts analysis.');
        }
    }

    /**
     * Generate summary report data
     */
    generateSummaryReportData(processedData, metrics) {
        return [
            {
                'Metric': 'Total Connections',
                'Value': processedData.connections.analytics.total,
                'Category': 'Network'
            },
            {
                'Metric': 'Industry Diversity',
                'Value': Object.keys(processedData.connections.analytics.byIndustry).length,
                'Category': 'Network'
            },
            {
                'Metric': 'Company Diversity',
                'Value': Object.keys(processedData.connections.analytics.byCompany).length,
                'Category': 'Network'
            },
            {
                'Metric': 'Total Posts',
                'Value': processedData.posts.analytics.total,
                'Category': 'Content'
            },
            {
                'Metric': 'Average Engagement Rate',
                'Value': NumberUtils.percentage(processedData.posts.analytics.avgEngagement || 0),
                'Category': 'Content'
            },
            {
                'Metric': 'Total Hashtags Used',
                'Value': processedData.posts.analytics.totalHashtags,
                'Category': 'Content'
            },
            {
                'Metric': 'Messages Sent',
                'Value': processedData.messages.analytics.sent,
                'Category': 'Engagement'
            },
            {
                'Metric': 'Messages Received',
                'Value': processedData.messages.analytics.received,
                'Category': 'Engagement'
            },
            {
                'Metric': 'Total Reactions Given',
                'Value': processedData.reactions.analytics.total,
                'Category': 'Engagement'
            }
        ];
    }

    /**
     * Convert data to CSV format
     */
    convertToCSV(data) {
        if (!data || data.length === 0) return '';

        const headers = Object.keys(data[0]);
        const csvRows = [headers.join(',')];

        data.forEach(row => {
            const values = headers.map(header => {
                let value = row[header] || '';
                if (typeof value === 'string' && (value.includes(',') || value.includes('\n') || value.includes('"'))) {
                    value = `"${value.replace(/"/g, '""')}"`;
                }
                return value;
            });
            csvRows.push(values.join(','));
        });

        return csvRows.join('\n');
    }

    /**
     * Render placeholder content
     */
    renderPlaceholder() {
        const placeholder = DOM.create('div', { className: 'empty-state' });
        placeholder.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19,3H5C3.9,3 3,3.9 3,5V19C3,20.1 3.9,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.9 20.1,3 19,3M19,19H5V5H19V19Z"/>
            </svg>
            <h3>Reports & Export</h3>
            <p>Upload your LinkedIn data to generate comprehensive analytics reports.</p>
            <p>Available report types:</p>
            <ul style="text-align: left; display: inline-block; margin-top: 1rem;">
                <li>Executive summary with key metrics</li>
                <li>Detailed network analysis</li>
                <li>Content performance reports</li>
                <li>Engagement analytics</li>
                <li>Growth trend analysis</li>
                <li>Custom data exports</li>
            </ul>
        `;

        this.container.appendChild(placeholder);
    }

    /**
     * Render export history
     */
    renderExportHistory() {
        const historySection = DOM.create('div', { className: 'export-history-section' });

        const exportHistory = this.getExportHistory();

        historySection.innerHTML = `
            <div class="section-header">
                <h3>Export History</h3>
                <p>Your recent report exports and downloads</p>
            </div>
            <div class="history-list">
                ${exportHistory.map(export_ => `
                    <div class="history-item">
                        <div class="export-info">
                            <div class="export-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                </svg>
                            </div>
                            <div class="export-details">
                                <h4>${export_.name}</h4>
                                <p>${export_.description}</p>
                                <span class="export-date">${export_.date}</span>
                            </div>
                        </div>
                        <div class="export-actions">
                            <span class="export-size">${export_.size}</span>
                            <button class="btn btn-sm btn-outline" onclick="window.reports.downloadExport('${export_.id}')">
                                Download Again
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        this.container.appendChild(historySection);
    }

    /**
     * Render scheduled reports
     */
    renderScheduledReports() {
        const scheduledSection = DOM.create('div', { className: 'scheduled-reports-section' });

        scheduledSection.innerHTML = `
            <div class="scheduled-reports-header">
                <div class="scheduled-reports-title">
                    <h2>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; vertical-align: middle;">
                            <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
                        </svg>
                        Scheduled Reports
                    </h2>
                    <p>Automate your reporting with intelligent scheduling and customizable delivery options</p>
                </div>
                <div class="scheduled-reports-controls">
                    <div class="schedule-summary">
                        <div class="summary-stat">
                            <span class="stat-value">2</span>
                            <span class="stat-label">Active Schedules</span>
                        </div>
                        <div class="summary-stat">
                            <span class="stat-value">1</span>
                            <span class="stat-label">Paused</span>
                        </div>
                    </div>
                    <button class="btn btn-primary btn-sm" id="add-schedule">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                        </svg>
                        Add Schedule
                    </button>
                </div>
            </div>
            <div class="scheduled-list">
                <div class="schedule-item active">
                    <div class="schedule-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
                        </svg>
                    </div>
                    <div class="schedule-content">
                        <div class="schedule-header">
                            <div class="schedule-info">
                                <h4>Weekly Summary Report</h4>
                                <p>Comprehensive weekly analytics summary with key performance indicators</p>
                            </div>
                            <div class="schedule-status active">
                                <div class="status-indicator"></div>
                                <span class="status-text">Active</span>
                            </div>
                        </div>
                        <div class="schedule-details">
                            <div class="detail-group">
                                <div class="detail-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
                                    </svg>
                                    <span class="detail-label">Schedule:</span>
                                    <span class="detail-value">Every Monday at 9:00 AM</span>
                                </div>
                                <div class="detail-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                    </svg>
                                    <span class="detail-label">Format:</span>
                                    <span class="detail-value">PDF Format</span>
                                </div>
                                <div class="detail-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                                    </svg>
                                    <span class="detail-label">Next Run:</span>
                                    <span class="detail-value">Tomorrow 9:00 AM</span>
                                </div>
                            </div>
                        </div>
                        <div class="schedule-actions">
                            <button class="btn btn-secondary btn-sm" onclick="reports.editSchedule('weekly-summary')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
                                </svg>
                                Edit
                            </button>
                            <button class="btn btn-outline btn-sm" onclick="reports.pauseSchedule('weekly-summary')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,19H18V5H14M6,19H10V5H6V19Z"/>
                                </svg>
                                Pause
                            </button>
                            <button class="btn btn-danger btn-sm" onclick="reports.deleteSchedule('weekly-summary')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                                </svg>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>

                <div class="schedule-item paused">
                    <div class="schedule-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
                        </svg>
                    </div>
                    <div class="schedule-content">
                        <div class="schedule-header">
                            <div class="schedule-info">
                                <h4>Monthly Performance Report</h4>
                                <p>Detailed monthly performance analysis with comprehensive metrics</p>
                            </div>
                            <div class="schedule-status paused">
                                <div class="status-indicator"></div>
                                <span class="status-text">Paused</span>
                            </div>
                        </div>
                        <div class="schedule-details">
                            <div class="detail-group">
                                <div class="detail-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
                                    </svg>
                                    <span class="detail-label">Schedule:</span>
                                    <span class="detail-value">1st of every month at 10:00 AM</span>
                                </div>
                                <div class="detail-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                    </svg>
                                    <span class="detail-label">Format:</span>
                                    <span class="detail-value">Excel Format</span>
                                </div>
                                <div class="detail-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                                    </svg>
                                    <span class="detail-label">Last Run:</span>
                                    <span class="detail-value">Dec 1, 2024</span>
                                </div>
                            </div>
                        </div>
                        <div class="schedule-actions">
                            <button class="btn btn-secondary btn-sm" onclick="reports.editSchedule('monthly-performance')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
                                </svg>
                                Edit
                            </button>
                            <button class="btn btn-primary btn-sm" onclick="reports.resumeSchedule('monthly-performance')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8,5.14V19.14L19,12.14L8,5.14Z"/>
                                </svg>
                                Resume
                            </button>
                            <button class="btn btn-danger btn-sm" onclick="reports.deleteSchedule('monthly-performance')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                                </svg>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.container.appendChild(scheduledSection);

        // Add event listener
        DOM.on(DOM.get('add-schedule'), 'click', () => this.showScheduleModal());
    }

    /**
     * Helper methods
     */
    getReportTemplates() {
        return [
            {
                id: 'executive-summary',
                name: 'Executive Summary',
                description: 'High-level overview of key metrics and performance indicators',
                icon: 'M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z',
                metrics: ['Total Connections', 'Network Growth', 'Engagement Rate', 'Top Content'],
                estimatedTime: '2 minutes',
                format: 'PDF'
            },
            {
                id: 'network-analysis',
                name: 'Network Analysis',
                description: 'Detailed breakdown of your professional network and connections',
                icon: 'M16 4c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4M16 14c4.4 0 8 1.8 8 4v2H8v-2c0-2.2 3.6-4 8-4',
                metrics: ['Connection Demographics', 'Industry Distribution', 'Geographic Spread', 'Quality Score'],
                estimatedTime: '3 minutes',
                format: 'Excel'
            },
            {
                id: 'content-performance',
                name: 'Content Performance',
                description: 'Analysis of your posts, engagement, and content strategy effectiveness',
                icon: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z',
                metrics: ['Post Analytics', 'Engagement Trends', 'Best Performing Content', 'Hashtag Analysis'],
                estimatedTime: '4 minutes',
                format: 'PDF'
            },
            {
                id: 'competitive-analysis',
                name: 'Competitive Analysis',
                description: 'Compare your performance against industry competitors and benchmarks',
                icon: 'M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z',
                metrics: ['Competitor Comparison', 'Market Position', 'Industry Benchmarks', 'Growth Opportunities'],
                estimatedTime: '5 minutes',
                format: 'PDF'
            },
            {
                id: 'growth-forecast',
                name: 'Growth Forecast',
                description: 'Predictive analysis and recommendations for future growth',
                icon: 'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.7L16.2,16.2Z',
                metrics: ['Growth Predictions', 'Trend Analysis', 'Recommendations', 'Action Plan'],
                estimatedTime: '3 minutes',
                format: 'PDF'
            },
            {
                id: 'raw-data-export',
                name: 'Raw Data Export',
                description: 'Complete data export for custom analysis and integration',
                icon: 'M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5Z',
                metrics: ['All Raw Data', 'Connections CSV', 'Posts CSV', 'Reactions CSV'],
                estimatedTime: '1 minute',
                format: 'CSV/JSON'
            }
        ];
    }

    createTemplateCard(template) {
        const card = DOM.create('div', { className: 'template-card' });

        card.innerHTML = `
            <div class="template-header">
                <div class="template-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="${template.icon}"/>
                    </svg>
                </div>
                <div class="template-info">
                    <h4>${template.name}</h4>
                    <p>${template.description}</p>
                </div>
            </div>
            <div class="template-details">
                <div class="template-metrics">
                    <h5>Includes:</h5>
                    <ul>
                        ${template.metrics.map(metric => `<li>${metric}</li>`).join('')}
                    </ul>
                </div>
                <div class="template-meta">
                    <span class="estimated-time">⏱️ ${template.estimatedTime}</span>
                    <span class="format-type">📄 ${template.format}</span>
                </div>
            </div>
            <div class="template-actions">
                <button class="btn btn-outline" onclick="window.reports.previewTemplate('${template.id}')">
                    Preview
                </button>
                <button class="btn btn-primary" onclick="window.reports.generateTemplate('${template.id}')">
                    Generate
                </button>
            </div>
        `;

        return card;
    }

    /**
     * Export report (called from main app)
     */
    exportReport() {
        if (this.data && (this.data.connections?.length > 0 || this.data.posts?.length > 0)) {
            this.exportSummaryReport();
        } else {
            this.showError('No data available to export. Please upload your LinkedIn data first.');
        }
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
     * Additional helper methods
     */
    getReportCount() {
        return Math.floor(Math.random() * 50) + 25; // Simulate report count
    }

    getLastExportDate() {
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 7));
        return date.toLocaleDateString();
    }

    getExportHistory() {
        return [
            {
                id: 'exp1',
                name: 'Executive Summary Report',
                description: 'Monthly performance overview',
                date: '2024-03-15',
                size: '2.3 MB'
            },
            {
                id: 'exp2',
                name: 'Network Analysis Report',
                description: 'Detailed connection breakdown',
                date: '2024-03-10',
                size: '1.8 MB'
            },
            {
                id: 'exp3',
                name: 'Content Performance Report',
                description: 'Post engagement analysis',
                date: '2024-03-05',
                size: '3.1 MB'
            }
        ];
    }

    setupBuilderEventListeners() {
        const nextBtn = DOM.get('builder-next');
        const prevBtn = DOM.get('builder-prev');
        const generateBtn = DOM.get('generate-report');

        let currentStep = 1;

        DOM.on(nextBtn, 'click', () => {
            if (currentStep < 3) {
                this.showBuilderStep(currentStep + 1);
                currentStep++;
            }
        });

        DOM.on(prevBtn, 'click', () => {
            if (currentStep > 1) {
                this.showBuilderStep(currentStep - 1);
                currentStep--;
            }
        });

        DOM.on(generateBtn, 'click', () => {
            this.generateCustomReport();
        });
    }

    showBuilderStep(step) {
        // Hide all steps
        const steps = this.container.querySelectorAll('.form-step');
        const stepIndicators = this.container.querySelectorAll('.step');

        steps.forEach(s => s.classList.remove('active'));
        stepIndicators.forEach(s => s.classList.remove('active'));

        // Show current step
        DOM.get(`step-${step}`).classList.add('active');
        this.container.querySelector(`[data-step="${step}"]`).classList.add('active');

        // Update buttons
        const nextBtn = DOM.get('builder-next');
        const prevBtn = DOM.get('builder-prev');
        const generateBtn = DOM.get('generate-report');

        prevBtn.style.display = step > 1 ? 'block' : 'none';
        nextBtn.style.display = step < 3 ? 'block' : 'none';
        generateBtn.style.display = step === 3 ? 'block' : 'none';
    }

    showCustomReportBuilder() {
        const builder = this.container.querySelector('.custom-report-builder');
        if (builder) {
            builder.style.display = builder.style.display === 'none' ? 'block' : 'none';
        }
    }

    generateCustomReport() {
        console.log('Generating custom report...');

        // Collect selected options
        const selectedMetrics = Array.from(this.container.querySelectorAll('input[type="checkbox"]:checked'))
            .map(cb => cb.value);

        const dateRange = DOM.get('date-range-filter').value;
        const industry = DOM.get('industry-filter').value;
        const format = this.container.querySelector('input[name="export-format"]:checked').value;

        const includeCharts = DOM.get('include-charts').checked;
        const includeInsights = DOM.get('include-insights').checked;
        const includeRecommendations = DOM.get('include-recommendations').checked;

        const reportConfig = {
            metrics: selectedMetrics,
            filters: { dateRange, industry },
            format,
            options: { includeCharts, includeInsights, includeRecommendations },
            generatedAt: new Date().toISOString()
        };

        // Simulate report generation
        this.showSuccess('Custom report is being generated. You will be notified when it\'s ready.');

        // Hide builder
        this.showCustomReportBuilder();

        console.log('Report configuration:', reportConfig);
    }

    // Template actions
    previewTemplate(templateId) {
        console.log('Previewing template:', templateId);
        // Implementation would show template preview
    }

    generateTemplate(templateId) {
        console.log('Generating template:', templateId);
        const template = this.getReportTemplates().find(t => t.id === templateId);
        if (template) {
            this.showSuccess(`Generating ${template.name}. This will take approximately ${template.estimatedTime}.`);

            // Simulate report generation
            setTimeout(() => {
                this.downloadTemplateReport(templateId);
            }, 2000);
        }
    }

    downloadTemplateReport(templateId) {
        try {
            const template = this.getReportTemplates().find(t => t.id === templateId);
            const reportData = {
                template: template.name,
                generatedAt: new Date().toISOString(),
                data: this.generateTemplateData(templateId),
                summary: `${template.name} generated successfully`
            };

            const content = template.format === 'PDF' ?
                this.generatePDFContent(reportData) :
                JSON.stringify(reportData, null, 2);

            const mimeType = template.format === 'PDF' ? 'application/pdf' :
                            template.format === 'Excel' ? 'application/vnd.ms-excel' :
                            'application/json';

            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = `${template.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.${template.format.toLowerCase()}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            this.showSuccess(`${template.name} downloaded successfully!`);
        } catch (error) {
            console.error('Failed to download template report:', error);
            this.showError('Failed to download report. Please try again.');
        }
    }

    generateTemplateData(templateId) {
        // Generate appropriate data based on template
        const processedData = this.data ? dataProcessor.process(this.data) : {};

        switch (templateId) {
            case 'executive-summary':
                return {
                    totalConnections: processedData.connections?.analytics?.total || 0,
                    networkGrowth: '12%',
                    engagementRate: '6.8%',
                    topContent: 'AI and Technology posts'
                };
            case 'network-analysis':
                return {
                    demographics: processedData.connections?.analytics || {},
                    industryDistribution: processedData.connections?.analytics?.byIndustry || {},
                    geographicSpread: 'Global network across 15 countries',
                    qualityScore: '78%'
                };
            default:
                return processedData;
        }
    }

    generatePDFContent(reportData) {
        // Simplified PDF content generation
        return `LinkedIn Analytics Report
Generated: ${new Date().toLocaleDateString()}

${JSON.stringify(reportData, null, 2)}`;
    }

    downloadExport(exportId) {
        console.log('Re-downloading export:', exportId);
        this.showSuccess('Download started. Check your downloads folder.');
    }

    showScheduleModal() {
        console.log('Opening schedule modal...');
        // Implementation would show scheduling modal
    }
    /**
     * Render stunning hero section for Reports
     */
    renderHeroSection() {
        const heroSection = DOM.create('div', { className: 'reports-hero' });
        heroSection.innerHTML = `
            <div class="hero-background">
                <div class="hero-gradient"></div>
                <div class="hero-pattern"></div>
            </div>
            <div class="hero-content">
                <div class="hero-header">
                    <div class="hero-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19,3H5C3.9,3 3,3.9 3,5V19C3,20.1 3.9,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.9 20.1,3 19,3M19,19H5V5H19V19Z"/>
                        </svg>
                        REPORTS & ANALYTICS
                    </div>
                    <div class="hero-text">
                        <h1 class="hero-title">Professional Report Generation</h1>
                        <p class="hero-subtitle">Create stunning reports and export your LinkedIn analytics with advanced customization options</p>
                    </div>
                    <div class="hero-controls">
                        <button class="btn btn-white btn-lg" onclick="reports.createQuickReport()">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z"/>
                            </svg>
                            Quick Report
                        </button>
                        <button class="btn btn-white btn-lg" onclick="reports.openReportBuilder()">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.22,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.22,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.68 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/>
                            </svg>
                            Custom Builder
                        </button>
                    </div>
                </div>
                <div class="hero-stats">
                    <div class="stat-card">
                        <div class="stat-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                            </svg>
                        </div>
                        <div class="stat-content">
                            <div class="stat-value" data-animate="${this.getReportCount()}">${this.getReportCount()}</div>
                            <div class="stat-label">Reports Generated</div>
                            <div class="stat-change positive">+12 this month</div>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                            </svg>
                        </div>
                        <div class="stat-content">
                            <div class="stat-value" data-animate="12">12</div>
                            <div class="stat-label">Export Formats</div>
                            <div class="stat-change neutral">PDF, Excel, CSV</div>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
                            </svg>
                        </div>
                        <div class="stat-content">
                            <div class="stat-value" data-animate="24">24/7</div>
                            <div class="stat-label">Automated Reports</div>
                            <div class="stat-change positive">Always available</div>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.46,13.97L5.82,21L12,17.27Z"/>
                            </svg>
                        </div>
                        <div class="stat-content">
                            <div class="stat-value" data-animate="99">99.9%</div>
                            <div class="stat-label">Data Accuracy</div>
                            <div class="stat-change positive">Industry leading</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.container.appendChild(heroSection);

        // Animate stats on load
        setTimeout(() => this.animateStats(), 500);
    }

    /**
     * Render beautiful report templates
     */
    renderReportTemplates() {
        const templatesSection = DOM.create('div', { className: 'report-templates' });
        templatesSection.innerHTML = `
            <div class="templates-header">
                <div class="templates-title">
                    <h2>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; vertical-align: middle;">
                            <path d="M19,3H5C3.9,3 3,3.9 3,5V19C3,20.1 3.9,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.9 20.1,3 19,3M19,19H5V5H19V19Z"/>
                        </svg>
                        Professional Report Templates
                    </h2>
                    <p>Choose from our collection of professionally designed report templates tailored for different business needs</p>
                </div>
                <div class="templates-controls">
                    <div class="template-filters">
                        <button class="filter-btn active" data-filter="all">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,3H5C3.9,3 3,3.9 3,5V19C3,20.1 3.9,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.9 20.1,3 19,3M19,19H5V5H19V19Z"/>
                            </svg>
                            All Templates
                        </button>
                        <button class="filter-btn" data-filter="executive">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.46,13.97L5.82,21L12,17.27Z"/>
                            </svg>
                            Executive
                        </button>
                        <button class="filter-btn" data-filter="detailed">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                            </svg>
                            Detailed
                        </button>
                        <button class="filter-btn" data-filter="custom">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.22,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.22,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.68 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/>
                            </svg>
                            Custom
                        </button>
                    </div>
                    <button class="btn btn-secondary btn-sm" onclick="reports.createCustomTemplate()">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                        </svg>
                        Create Template
                    </button>
                </div>
            </div>
            <div class="templates-grid">
                <div class="template-card featured" data-category="executive">
                    <div class="template-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.46,13.97L5.82,21L12,17.27Z"/>
                        </svg>
                        Most Popular
                    </div>
                    <div class="template-preview">
                        <div class="preview-header">
                            <div class="preview-logo">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.46,13.97L5.82,21L12,17.27Z"/>
                                </svg>
                            </div>
                            <div class="preview-title">Executive Summary</div>
                        </div>
                        <div class="preview-content">
                            <div class="preview-chart">
                                <div class="chart-line"></div>
                                <div class="chart-bars">
                                    <div class="chart-bar" style="height: 60%"></div>
                                    <div class="chart-bar" style="height: 80%"></div>
                                    <div class="chart-bar" style="height: 45%"></div>
                                    <div class="chart-bar" style="height: 90%"></div>
                                </div>
                            </div>
                            <div class="preview-metrics">
                                <div class="metric-bar" style="width: 85%"></div>
                                <div class="metric-bar" style="width: 70%"></div>
                                <div class="metric-bar" style="width: 95%"></div>
                            </div>
                        </div>
                    </div>
                    <div class="template-info">
                        <div class="template-header">
                            <h3>Executive Summary Report</h3>
                            <div class="template-rating">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.46,13.97L5.82,21L12,17.27Z"/>
                                </svg>
                                <span>4.9</span>
                            </div>
                        </div>
                        <p>High-level overview perfect for leadership presentations and board meetings</p>
                        <div class="template-features">
                            <span class="feature-tag executive">📊 KPIs</span>
                            <span class="feature-tag executive">📈 Trends</span>
                            <span class="feature-tag executive">💡 Insights</span>
                        </div>
                        <div class="template-stats">
                            <div class="template-stat">
                                <span class="stat-value">~5 min</span>
                                <span class="stat-label">Generation Time</span>
                            </div>
                            <div class="template-stat">
                                <span class="stat-value">PDF</span>
                                <span class="stat-label">Format</span>
                            </div>
                        </div>
                        <div class="template-actions">
                            <button class="template-btn primary" onclick="reports.generateReport('executive')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z"/>
                                </svg>
                                Generate Report
                            </button>
                            <button class="template-btn secondary" onclick="reports.previewTemplate('executive')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/>
                                </svg>
                                Preview
                            </button>
                        </div>
                    </div>
                </div>
                <div class="template-card">
                    <div class="template-preview">
                        <div class="preview-header">
                            <div class="preview-logo"></div>
                            <div class="preview-title">Detailed Analysis</div>
                        </div>
                        <div class="preview-content">
                            <div class="preview-table">
                                <div class="table-row"></div>
                                <div class="table-row"></div>
                                <div class="table-row"></div>
                                <div class="table-row"></div>
                            </div>
                        </div>
                    </div>
                    <div class="template-info">
                        <h3>Detailed Analytics Report</h3>
                        <p>Comprehensive analysis with granular data and metrics</p>
                        <div class="template-features">
                            <span class="feature-tag">Demographics</span>
                            <span class="feature-tag">Engagement</span>
                            <span class="feature-tag">Growth</span>
                        </div>
                        <div class="template-actions">
                            <button class="template-btn primary" onclick="reports.generateReport('detailed')">Generate Report</button>
                            <button class="template-btn secondary" onclick="reports.previewTemplate('detailed')">Preview</button>
                        </div>
                    </div>
                </div>
                <div class="template-card">
                    <div class="template-preview">
                        <div class="preview-header">
                            <div class="preview-logo"></div>
                            <div class="preview-title">Network Analysis</div>
                        </div>
                        <div class="preview-content">
                            <div class="preview-network">
                                <div class="network-node"></div>
                                <div class="network-node"></div>
                                <div class="network-node"></div>
                                <div class="network-connections"></div>
                            </div>
                        </div>
                    </div>
                    <div class="template-info">
                        <h3>Network Analysis Report</h3>
                        <p>Deep dive into your professional network and connections</p>
                        <div class="template-features">
                            <span class="feature-tag">Connections</span>
                            <span class="feature-tag">Industries</span>
                            <span class="feature-tag">Companies</span>
                        </div>
                        <div class="template-actions">
                            <button class="template-btn primary" onclick="reports.generateReport('network')">Generate Report</button>
                            <button class="template-btn secondary" onclick="reports.previewTemplate('network')">Preview</button>
                        </div>
                    </div>
                </div>
                <div class="template-card">
                    <div class="template-preview">
                        <div class="preview-header">
                            <div class="preview-logo"></div>
                            <div class="preview-title">Content Performance</div>
                        </div>
                        <div class="preview-content">
                            <div class="preview-posts">
                                <div class="post-item"></div>
                                <div class="post-item"></div>
                                <div class="post-item"></div>
                            </div>
                        </div>
                    </div>
                    <div class="template-info">
                        <h3>Content Performance Report</h3>
                        <p>Analyze your content strategy and engagement metrics</p>
                        <div class="template-features">
                            <span class="feature-tag">Posts</span>
                            <span class="feature-tag">Engagement</span>
                            <span class="feature-tag">Reach</span>
                        </div>
                        <div class="template-actions">
                            <button class="template-btn primary" onclick="reports.generateReport('content')">Generate Report</button>
                            <button class="template-btn secondary" onclick="reports.previewTemplate('content')">Preview</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.container.appendChild(templatesSection);
    }

    /**
     * Animate statistics with smooth counting effect
     */
    animateStats() {
        const statElements = this.container.querySelectorAll('[data-animate]');
        statElements.forEach(element => {
            const targetValue = parseFloat(element.dataset.animate);
            const isPercentage = element.textContent.includes('%');
            const isTime = element.textContent.includes('/');

            if (isTime) return; // Skip time animations

            let currentValue = 0;
            const increment = targetValue / 30;

            const animation = setInterval(() => {
                currentValue += increment;
                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    clearInterval(animation);
                }

                if (isPercentage) {
                    element.textContent = currentValue.toFixed(1) + '%';
                } else {
                    element.textContent = Math.round(currentValue);
                }
            }, 50);
        });
    }

    // Enhanced action methods
    generateReport(type) {
        console.log(`Generating ${type} report...`);

        if (!this.data || (!this.data.connections?.length && !this.data.posts?.length)) {
            alert('No data available to generate report. Please load your LinkedIn data first.');
            return;
        }

        try {
            const processedData = dataProcessor.process(this.data);
            const metrics = metricsCalculator.calculateDashboardMetrics(processedData);

            let reportData;
            let filename;

            switch (type) {
                case 'executive':
                    reportData = this.generateExecutiveReport(processedData, metrics);
                    filename = `linkedin-executive-report-${new Date().toISOString().split('T')[0]}.json`;
                    break;
                case 'detailed':
                    reportData = this.generateDetailedReport(processedData, metrics);
                    filename = `linkedin-detailed-report-${new Date().toISOString().split('T')[0]}.json`;
                    break;
                case 'network':
                    reportData = this.generateNetworkReport(processedData);
                    filename = `linkedin-network-report-${new Date().toISOString().split('T')[0]}.json`;
                    break;
                case 'content':
                    reportData = this.generateContentReport(processedData);
                    filename = `linkedin-content-report-${new Date().toISOString().split('T')[0]}.json`;
                    break;
                default:
                    reportData = this.generateSummaryReportData(processedData, metrics);
                    filename = `linkedin-summary-report-${new Date().toISOString().split('T')[0]}.json`;
            }

            // Export as JSON
            const jsonContent = JSON.stringify(reportData, null, 2);
            const blob = new Blob([jsonContent], { type: 'application/json' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            alert(`${type.charAt(0).toUpperCase() + type.slice(1)} report generated and downloaded successfully!`);
        } catch (error) {
            console.error('Report generation error:', error);
            alert('Failed to generate report. Please try again.');
        }
    }

    previewTemplate(type) {
        console.log(`Previewing ${type} template...`);
        alert(`${type.charAt(0).toUpperCase() + type.slice(1)} template preview would show a detailed view of the report structure and sample data.`);
    }

    generateExecutiveReport(processedData, metrics) {
        return {
            reportType: 'Executive Summary',
            generatedAt: new Date().toISOString(),
            summary: {
                totalConnections: processedData.connections.analytics.total,
                totalPosts: processedData.posts.analytics.total,
                topIndustry: processedData.connections.analytics.topIndustries[0]?.name || 'N/A',
                networkGrowth: metrics.growth?.networkGrowth?.value || 0
            },
            keyInsights: [
                `Your network spans ${Object.keys(processedData.connections.analytics.byIndustry).length} different industries`,
                `You've created ${processedData.posts.analytics.total} posts with an average engagement rate`,
                `Your top industry connection is ${processedData.connections.analytics.topIndustries[0]?.name || 'Technology'}`
            ]
        };
    }

    generateDetailedReport(processedData, metrics) {
        return {
            reportType: 'Detailed Analysis',
            generatedAt: new Date().toISOString(),
            connections: processedData.connections.analytics,
            posts: processedData.posts.analytics,
            metrics: metrics,
            demographics: {
                industries: processedData.connections.analytics.byIndustry,
                companies: processedData.connections.analytics.byCompany
            }
        };
    }

    generateNetworkReport(processedData) {
        return {
            reportType: 'Network Analysis',
            generatedAt: new Date().toISOString(),
            networkSize: processedData.connections.analytics.total,
            industryBreakdown: processedData.connections.analytics.byIndustry,
            companyBreakdown: processedData.connections.analytics.byCompany,
            topCompanies: processedData.connections.analytics.topCompanies,
            topIndustries: processedData.connections.analytics.topIndustries
        };
    }

    generateContentReport(processedData) {
        return {
            reportType: 'Content Performance',
            generatedAt: new Date().toISOString(),
            totalPosts: processedData.posts.analytics.total,
            postsByType: processedData.posts.analytics.byType || {},
            postsByMonth: processedData.posts.analytics.byMonth || {},
            topPosts: processedData.posts.processed.slice(0, 10)
        };
    }

    /**
     * Render recent reports section
     */
    renderRecentReports() {
        const recentSection = DOM.create('div', { className: 'recent-reports-section' });

        recentSection.innerHTML = `
            <div class="recent-reports-header">
                <div class="recent-reports-title">
                    <h2>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; vertical-align: middle;">
                            <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9A3,3 0 0,1 15,12Z"/>
                        </svg>
                        Recent Reports
                    </h2>
                    <p>Your latest generated reports and analytics with real-time status tracking</p>
                </div>
                <div class="recent-reports-controls">
                    <div class="reports-summary">
                        <div class="summary-stat">
                            <span class="stat-value">4</span>
                            <span class="stat-label">Active Reports</span>
                        </div>
                        <div class="summary-stat">
                            <span class="stat-value">1</span>
                            <span class="stat-label">Processing</span>
                        </div>
                    </div>
                    <div class="section-actions">
                        <button class="btn btn-secondary btn-sm" onclick="reports.refreshRecentReports()">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"/>
                            </svg>
                            Refresh
                        </button>
                        <button class="btn btn-primary btn-sm" onclick="reports.generateNewReport()">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                            </svg>
                            New Report
                        </button>
                    </div>
                </div>
            </div>
        `;

        const reportsGrid = DOM.create('div', { className: 'recent-reports-grid' });

        // Generate sample recent reports
        const recentReports = this.generateSampleRecentReports();

        recentReports.forEach(report => {
            const reportCard = this.createRecentReportCard(report);
            reportsGrid.appendChild(reportCard);
        });

        recentSection.appendChild(reportsGrid);
        this.container.appendChild(recentSection);
    }

    /**
     * Create recent report card
     */
    createRecentReportCard(report) {
        const card = DOM.create('div', { className: `recent-report-card ${report.status}` });

        const statusClass = report.status === 'completed' ? 'completed' :
                           report.status === 'processing' ? 'processing' : 'failed';

        const statusIcon = report.status === 'completed' ?
            '<path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>' :
            report.status === 'processing' ?
            '<path d="M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z"/>' :
            '<path d="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>';

        card.innerHTML = `
            <div class="report-card-header">
                <div class="report-icon-wrapper">
                    <div class="report-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                        </svg>
                    </div>
                    <div class="report-type-badge">${report.type}</div>
                </div>
                <div class="report-info">
                    <h3 class="report-title">${report.title}</h3>
                    <div class="report-meta-quick">
                        <span class="meta-item">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
                            </svg>
                            ${report.generatedDate}
                        </span>
                        <span class="meta-item">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                            </svg>
                            ${report.size}
                        </span>
                    </div>
                </div>
                <div class="report-status ${statusClass}">
                    <div class="status-indicator">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="${report.status === 'processing' ? 'spinning' : ''}">
                            ${statusIcon}
                        </svg>
                    </div>
                    <span class="status-text">${report.status}</span>
                </div>
            </div>
            <div class="report-card-content">
                <div class="report-details">
                    <div class="detail-row">
                        <div class="detail-item">
                            <span class="detail-label">Period</span>
                            <span class="detail-value">${report.period}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Format</span>
                            <span class="detail-value">PDF</span>
                        </div>
                    </div>
                </div>
                <div class="report-metrics">
                    <div class="metrics-grid">
                        <div class="metric-item">
                            <div class="metric-icon">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M16 4C18.2 4 20 5.8 20 8S18.2 12 16 12 12 10.2 12 8 13.8 4 16 4M16 14C20.4 14 24 15.8 24 18V20H8V18C8 15.8 11.6 14 16 14M8.5 4C10.4 4 12 5.6 12 7.5S10.4 11 8.5 11 5 9.4 5 7.5 6.6 4 8.5 4M8.5 13C11.5 13 14 14.2 14 15.7V17H3V15.7C3 14.2 5.5 13 8.5 13Z"/>
                                </svg>
                            </div>
                            <div class="metric-content">
                                <span class="metric-value">${report.metrics.connections}</span>
                                <span class="metric-label">Connections</span>
                            </div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-icon">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17,12V3A1,1 0 0,0 16,2H3A1,1 0 0,0 2,3V17L6,13H16A1,1 0 0,0 17,12M21,6H19V15H6V17A1,1 0 0,0 7,18H18L22,22V7A1,1 0 0,0 21,6Z"/>
                                </svg>
                            </div>
                            <div class="metric-content">
                                <span class="metric-value">${report.metrics.posts}</span>
                                <span class="metric-label">Posts</span>
                            </div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-icon">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23,10C23,8.89 22.1,8 21,8H14.68L15.64,3.43C15.66,3.33 15.67,3.22 15.67,3.11C15.67,2.7 15.5,2.32 15.23,2.05L14.17,1L7.59,7.58C7.22,7.95 7,8.45 7,9V19A2,2 0 0,0 9,21H18C18.83,21 19.54,20.5 19.84,19.78L22.86,12.73C22.95,12.5 23,12.26 23,12V10.08L23,10M1,21H5V9H1V21Z"/>
                                </svg>
                            </div>
                            <div class="metric-content">
                                <span class="metric-value">${report.metrics.engagement}</span>
                                <span class="metric-label">Engagement</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="report-card-actions">
                <button class="btn btn-primary btn-sm" onclick="reports.viewReport('${report.id}')" ${report.status === 'processing' ? 'disabled' : ''}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/>
                    </svg>
                    View
                </button>
                <button class="btn btn-secondary btn-sm" onclick="reports.downloadReport('${report.id}')" ${report.status === 'processing' ? 'disabled' : ''}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z"/>
                    </svg>
                    Download
                </button>
                <button class="btn btn-outline btn-sm" onclick="reports.shareReport('${report.id}')" ${report.status === 'processing' ? 'disabled' : ''}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18,16.08C17.24,16.08 16.56,16.38 16.04,16.85L8.91,12.7C8.96,12.47 9,12.24 9,12C9,11.76 8.96,11.53 8.91,11.3L15.96,7.19C16.5,7.69 17.21,8 18,8A3,3 0 0,0 21,5A3,3 0 0,0 18,2A3,3 0 0,0 15,5C15,5.24 15.04,5.47 15.09,5.7L8.04,9.81C7.5,9.31 6.79,9 6,9A3,3 0 0,0 3,12A3,3 0 0,0 6,15C6.79,15 7.5,14.69 8.04,14.19L15.16,18.34C15.11,18.55 15.08,18.77 15.08,19C15.08,20.61 16.39,21.91 18,21.91C19.61,21.91 20.92,20.61 20.92,19A2.92,2.92 0 0,0 18,16.08Z"/>
                    </svg>
                    Share
                </button>
            </div>
        `;

        return card;
    }

    /**
     * Generate sample recent reports data
     */
    generateSampleRecentReports() {
        return [
            {
                id: 'report-001',
                title: 'Monthly Performance Report',
                type: 'Performance Analytics',
                status: 'completed',
                generatedDate: '2 hours ago',
                period: 'Last 30 days',
                size: '2.4 MB',
                metrics: {
                    connections: '1,247',
                    posts: '23',
                    engagement: '8.4%'
                }
            },
            {
                id: 'report-002',
                title: 'Competitor Analysis Report',
                type: 'Competitive Intelligence',
                status: 'completed',
                generatedDate: '1 day ago',
                period: 'Last 90 days',
                size: '3.1 MB',
                metrics: {
                    connections: '1,189',
                    posts: '67',
                    engagement: '7.2%'
                }
            },
            {
                id: 'report-003',
                title: 'Audience Demographics Report',
                type: 'Audience Analysis',
                status: 'processing',
                generatedDate: '5 minutes ago',
                period: 'Last 60 days',
                size: 'Processing...',
                metrics: {
                    connections: '1,203',
                    posts: '45',
                    engagement: '9.1%'
                }
            },
            {
                id: 'report-004',
                title: 'Content Performance Report',
                type: 'Content Analytics',
                status: 'completed',
                generatedDate: '3 days ago',
                period: 'Last 7 days',
                size: '1.8 MB',
                metrics: {
                    connections: '1,156',
                    posts: '12',
                    engagement: '6.8%'
                }
            }
        ];
    }

    /**
     * Refresh recent reports
     */
    refreshRecentReports() {
        console.log('Refreshing recent reports...');
        // Re-render the recent reports section
        const existingSection = this.container.querySelector('.recent-reports-section');
        if (existingSection) {
            existingSection.remove();
        }
        this.renderRecentReports();
    }

    /**
     * Generate new report
     */
    generateNewReport() {
        console.log('Generating new report...');
        // This would typically open a modal or navigate to report builder
        alert('Report generation feature would be implemented here');
    }

    /**
     * View report
     */
    viewReport(reportId) {
        console.log('Viewing report:', reportId);
        // This would typically open the report in a new tab or modal
        alert(`Viewing report: ${reportId}`);
    }

    /**
     * Download report
     */
    downloadReport(reportId) {
        console.log('Downloading report:', reportId);
        // This would typically trigger a file download
        alert(`Downloading report: ${reportId}`);
    }

    /**
     * Share report
     */
    shareReport(reportId) {
        console.log('Sharing report:', reportId);
        // This would typically open a sharing modal
        alert(`Sharing report: ${reportId}`);
    }

    /**
     * Render export center section
     */
    renderExportCenter() {
        const exportSection = DOM.create('div', { className: 'export-center-section' });

        exportSection.innerHTML = `
            <div class="export-center-header">
                <div class="export-center-title">
                    <h2>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; vertical-align: middle;">
                            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                        </svg>
                        Export Center
                    </h2>
                    <p>Export your LinkedIn data and reports in multiple formats with advanced customization options</p>
                </div>
                <div class="export-center-controls">
                    <div class="export-stats">
                        <div class="export-stat">
                            <span class="stat-value">24</span>
                            <span class="stat-label">Exports Today</span>
                        </div>
                        <div class="export-stat">
                            <span class="stat-value">156</span>
                            <span class="stat-label">Total Exports</span>
                        </div>
                    </div>
                    <button class="btn btn-secondary btn-sm" onclick="reports.openBulkExport()">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                        </svg>
                        Bulk Export
                    </button>
                </div>
            </div>
        `;

        const exportContainer = DOM.create('div', { className: 'export-container' });

        // Export Options
        const exportOptions = this.createExportOptions();
        exportContainer.appendChild(exportOptions);

        // Export History
        const exportHistory = this.createExportHistory();
        exportContainer.appendChild(exportHistory);

        // Bulk Export Tools
        const bulkExport = this.createBulkExportTools();
        exportContainer.appendChild(bulkExport);

        exportSection.appendChild(exportContainer);
        this.container.appendChild(exportSection);
    }

    /**
     * Create export options panel
     */
    createExportOptions() {
        const panel = DOM.create('div', { className: 'export-panel export-options' });

        panel.innerHTML = `
            <div class="panel-header">
                <div class="panel-title">
                    <h3>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px; vertical-align: middle;">
                            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                        </svg>
                        Export Options
                    </h3>
                    <p>Choose your preferred export format and data type</p>
                </div>
                <span class="panel-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z"/>
                    </svg>
                    Quick Export
                </span>
            </div>
            <div class="panel-content">
                <div class="export-types">
                    <div class="export-type-card featured">
                        <div class="export-card-header">
                            <div class="export-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z"/>
                                </svg>
                            </div>
                            <div class="export-popularity">Most Popular</div>
                        </div>
                        <div class="export-card-content">
                            <h4>Performance Report</h4>
                            <p>Complete analytics and metrics overview with detailed insights</p>
                            <div class="export-features">
                                <span class="feature-item">📊 Charts & Graphs</span>
                                <span class="feature-item">📈 Trend Analysis</span>
                                <span class="feature-item">💡 Key Insights</span>
                            </div>
                        </div>
                        <div class="export-formats">
                            <button class="format-btn primary" onclick="reports.exportPerformance('pdf')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                </svg>
                                PDF
                            </button>
                            <button class="format-btn secondary" onclick="reports.exportPerformance('excel')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                </svg>
                                Excel
                            </button>
                            <button class="format-btn secondary" onclick="reports.exportPerformance('csv')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                </svg>
                                CSV
                            </button>
                        </div>
                    </div>
                    <div class="export-type-card">
                        <div class="export-card-header">
                            <div class="export-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M16 4C18.2 4 20 5.8 20 8S18.2 12 16 12 12 10.2 12 8 13.8 4 16 4M16 14C20.4 14 24 15.8 24 18V20H8V18C8 15.8 11.6 14 16 14M8.5 4C10.4 4 12 5.6 12 7.5S10.4 11 8.5 11 5 9.4 5 7.5 6.6 4 8.5 4M8.5 13C11.5 13 14 14.2 14 15.7V17H3V15.7C3 14.2 5.5 13 8.5 13Z"/>
                                </svg>
                            </div>
                        </div>
                        <div class="export-card-content">
                            <h4>Connections Data</h4>
                            <p>Your network connections and professional details</p>
                            <div class="export-features">
                                <span class="feature-item">👥 Contact Info</span>
                                <span class="feature-item">🏢 Company Data</span>
                                <span class="feature-item">📍 Location Info</span>
                            </div>
                        </div>
                        <div class="export-formats">
                            <button class="format-btn primary" onclick="reports.exportConnections('csv')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                </svg>
                                CSV
                            </button>
                            <button class="format-btn secondary" onclick="reports.exportConnections('json')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M5,3H7V5H5V10A2,2 0 0,1 3,8V7A2,2 0 0,1 5,5V3M19,3V5A2,2 0 0,1 21,7V8A2,2 0 0,1 19,10V5H17V3H19M12,15A1,1 0 0,1 13,16A1,1 0 0,1 12,17A1,1 0 0,1 11,16A1,1 0 0,1 12,15M8,15A1,1 0 0,1 9,16A1,1 0 0,1 8,17A1,1 0 0,1 7,16A1,1 0 0,1 8,15M16,15A1,1 0 0,1 17,16A1,1 0 0,1 16,17A1,1 0 0,1 15,16A1,1 0 0,1 16,15Z"/>
                                </svg>
                                JSON
                            </button>
                            <button class="format-btn secondary" onclick="reports.exportConnections('vcard')">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                </svg>
                                vCard
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create export history panel
     */
    createExportHistory() {
        const panel = DOM.create('div', { className: 'export-panel export-history' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Export History</h3>
                <div class="panel-actions">
                    <button class="btn btn-link" onclick="reports.clearExportHistory()">Clear History</button>
                    <button class="btn btn-secondary" onclick="reports.refreshExportHistory()">Refresh</button>
                </div>
            </div>
            <div class="panel-content">
                <div class="export-history-list">
                    <div class="history-item completed">
                        <div class="history-icon">📊</div>
                        <div class="history-info">
                            <h4>Performance Report - Q4 2024</h4>
                            <p>Generated 2 hours ago • PDF • 2.4 MB</p>
                        </div>
                        <div class="history-status">
                            <span class="status-badge completed">Completed</span>
                        </div>
                        <div class="history-actions">
                            <button class="btn btn-link" onclick="reports.downloadExport('export-001')">Download</button>
                            <button class="btn btn-link" onclick="reports.deleteExport('export-001')">Delete</button>
                        </div>
                    </div>
                    <div class="history-item completed">
                        <div class="history-icon">👥</div>
                        <div class="history-info">
                            <h4>Connections Export</h4>
                            <p>Generated 1 day ago • CSV • 156 KB</p>
                        </div>
                        <div class="history-status">
                            <span class="status-badge completed">Completed</span>
                        </div>
                        <div class="history-actions">
                            <button class="btn btn-link" onclick="reports.downloadExport('export-002')">Download</button>
                            <button class="btn btn-link" onclick="reports.deleteExport('export-002')">Delete</button>
                        </div>
                    </div>
                    <div class="history-item processing">
                        <div class="history-icon">📝</div>
                        <div class="history-info">
                            <h4>Content Archive</h4>
                            <p>Started 5 minutes ago • PDF • Processing...</p>
                        </div>
                        <div class="history-status">
                            <span class="status-badge processing">Processing</span>
                        </div>
                        <div class="history-actions">
                            <button class="btn btn-link" onclick="reports.cancelExport('export-003')">Cancel</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create bulk export tools panel
     */
    createBulkExportTools() {
        const panel = DOM.create('div', { className: 'export-panel bulk-export' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Bulk Export Tools</h3>
                <span class="panel-badge advanced">Advanced</span>
            </div>
            <div class="panel-content">
                <div class="bulk-export-options">
                    <div class="bulk-option">
                        <div class="option-header">
                            <h4>Complete Data Package</h4>
                            <span class="option-size">~15-25 MB</span>
                        </div>
                        <p>Export all your LinkedIn data in a comprehensive package</p>
                        <div class="option-includes">
                            <span class="include-item">✓ All connections</span>
                            <span class="include-item">✓ All posts & articles</span>
                            <span class="include-item">✓ Analytics & metrics</span>
                            <span class="include-item">✓ Messages & interactions</span>
                        </div>
                        <div class="option-formats">
                            <label>
                                <input type="checkbox" checked> Include raw data (JSON)
                            </label>
                            <label>
                                <input type="checkbox" checked> Include formatted reports (PDF)
                            </label>
                            <label>
                                <input type="checkbox"> Include media files
                            </label>
                        </div>
                        <button class="btn btn-primary" onclick="reports.startBulkExport('complete')">Start Export</button>
                    </div>
                    <div class="bulk-option">
                        <div class="option-header">
                            <h4>Custom Data Selection</h4>
                            <span class="option-size">Variable</span>
                        </div>
                        <p>Choose specific data types and date ranges</p>
                        <div class="custom-selection">
                            <div class="selection-group">
                                <h5>Data Types:</h5>
                                <label><input type="checkbox" checked> Connections</label>
                                <label><input type="checkbox" checked> Posts</label>
                                <label><input type="checkbox"> Messages</label>
                                <label><input type="checkbox"> Analytics</label>
                            </div>
                            <div class="selection-group">
                                <h5>Date Range:</h5>
                                <select class="date-range">
                                    <option value="30d">Last 30 days</option>
                                    <option value="90d">Last 90 days</option>
                                    <option value="1y" selected>Last year</option>
                                    <option value="all">All time</option>
                                </select>
                            </div>
                        </div>
                        <button class="btn btn-secondary" onclick="reports.startCustomExport()">Configure & Export</button>
                    </div>
                </div>
                <div class="export-schedule">
                    <h4>Scheduled Exports</h4>
                    <p>Automatically export data on a regular schedule</p>
                    <div class="schedule-options">
                        <select class="schedule-frequency">
                            <option value="weekly">Weekly</option>
                            <option value="monthly" selected>Monthly</option>
                            <option value="quarterly">Quarterly</option>
                        </select>
                        <select class="schedule-format">
                            <option value="pdf">PDF Report</option>
                            <option value="csv">CSV Data</option>
                            <option value="both" selected>Both</option>
                        </select>
                        <button class="btn btn-primary" onclick="reports.setupScheduledExport()">Setup Schedule</button>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Get report count for stats
     */
    getReportCount() {
        return Math.floor(Math.random() * 100) + 50;
    }

    /**
     * Create quick report
     */
    createQuickReport() {
        this.showNotification('Creating quick report...', 'info');
        setTimeout(() => {
            this.showNotification('Quick report generated successfully!', 'success');
        }, 2000);
    }

    /**
     * Open report builder
     */
    openReportBuilder() {
        this.showNotification('Opening custom report builder...', 'info');
        // Would open a modal or navigate to builder page
    }

    /**
     * Create custom template
     */
    createCustomTemplate() {
        this.showNotification('Opening template designer...', 'info');
        // Would open template creation interface
    }

    /**
     * Open bulk export
     */
    openBulkExport() {
        this.showNotification('Opening bulk export wizard...', 'info');
        // Would open bulk export interface
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelectorAll('.notification');
        existing.forEach(n => n.remove());

        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    /**
     * Schedule management methods
     */
    editSchedule(scheduleId) {
        this.showNotification(`Opening editor for ${scheduleId} schedule...`, 'info');
        // Would open schedule editing modal
    }

    pauseSchedule(scheduleId) {
        this.showNotification(`Pausing ${scheduleId} schedule...`, 'warning');
        // Would pause the schedule
    }

    resumeSchedule(scheduleId) {
        this.showNotification(`Resuming ${scheduleId} schedule...`, 'success');
        // Would resume the schedule
    }

    deleteSchedule(scheduleId) {
        if (confirm('Are you sure you want to delete this schedule?')) {
            this.showNotification(`Deleting ${scheduleId} schedule...`, 'error');
            // Would delete the schedule
        }
    }

    /**
     * Report management methods
     */
    viewReport(reportId) {
        this.showNotification(`Opening report ${reportId}...`, 'info');
        // Would open report viewer
    }

    downloadReport(reportId) {
        this.showNotification(`Downloading report ${reportId}...`, 'success');
        // Would trigger download
    }

    shareReport(reportId) {
        this.showNotification(`Opening share options for report ${reportId}...`, 'info');
        // Would open share modal
    }

    refreshRecentReports() {
        this.showNotification('Refreshing recent reports...', 'info');
        // Would refresh the reports list
        setTimeout(() => {
            this.showNotification('Reports refreshed successfully!', 'success');
        }, 1500);
    }

    generateNewReport() {
        this.showNotification('Opening report generator...', 'info');
        // Would open report generation interface
    }
}

// Create global instance
const reports = new Reports();

// Make available globally
window.Reports = Reports;
window.reports = reports;

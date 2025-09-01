/**
 * LinkedIn Analytics Pro - Dashboard Component
 * Main dashboard with metrics, charts, and insights
 */

class Dashboard {
    constructor() {
        this.container = null;
        this.data = null;
        this.metrics = null;
        this.charts = new Map();
        this.refreshInterval = null;
    }

    /**
     * Render dashboard
     */
    render(data) {
        this.data = data;
        this.container = DOM.get('dashboard-content');

        if (!this.container) {
            console.error('Dashboard container not found');
            return;
        }

        try {
            // Check if required dependencies are available
            if (typeof dataProcessor === 'undefined') {
                console.error('DataProcessor not available. Please ensure dataProcessor.js is loaded.');
                this.showError('DataProcessor not loaded');
                return;
            }

            if (typeof metricsCalculator === 'undefined') {
                console.error('MetricsCalculator not available. Please ensure metricsCalculator.js is loaded.');
                this.showError('MetricsCalculator not loaded');
                return;
            }

            // Check if chartRenderer is available
            if (typeof chartRenderer === 'undefined') {
                console.error('ChartRenderer not available. Please ensure chartRenderer.js is loaded.');
                this.showChartError('ChartRenderer not loaded');
                return;
            }

            // Check if Chart.js is available
            if (typeof Chart === 'undefined') {
                console.error('Chart.js not available. Please ensure Chart.js is loaded.');
                this.showChartError('Chart.js not loaded');
                return;
            }

            // Process data and calculate metrics
            console.log('Dashboard: Processing data...', data);
            const processedData = dataProcessor.process(data);
            console.log('Dashboard: Processed data:', processedData);
            this.metrics = metricsCalculator.calculateDashboardMetrics(processedData);
            console.log('Dashboard: Calculated metrics:', this.metrics);

            // Clear existing content
            this.container.innerHTML = '';

            // Render dashboard sections in the order shown in the image
            this.renderHeader();
            this.renderTopInsightsRow();
            this.renderMiddleInsightsRow();
            this.renderMetricCards();
            this.renderCharts();

            // Setup auto-refresh
            this.setupAutoRefresh();
        } catch (error) {
            console.error('Dashboard rendering error:', error);
            this.container.innerHTML = `
                <div class="error-state">
                    <h3>Error Loading Dashboard</h3>
                    <p>There was an error processing your data: ${error.message}</p>
                    <p>Please check the console for more details.</p>
                </div>
            `;
        }
    }

    /**
     * Show chart error message
     */
    showChartError(message) {
        this.container.innerHTML = `
            <div class="error-state">
                <h3>Chart Renderer Not Available</h3>
                <p>The chart rendering system is not loaded: ${message}</p>
                <p>Please refresh the page or check the console for more details.</p>
                <button class="btn btn-primary" onclick="location.reload()">Refresh Page</button>
            </div>
        `;
    }

    /**
     * Show general error message
     */
    showError(message) {
        this.container.innerHTML = `
            <div class="error-state">
                <h3>Dashboard Error</h3>
                <p>There was an error loading the dashboard: ${message}</p>
                <p>Please refresh the page or check the console for more details.</p>
                <button class="btn btn-primary" onclick="location.reload()">Refresh Page</button>
            </div>
        `;
    }

    /**
     * Render dashboard header
     */
    renderHeader() {
        const header = DOM.create('div', { className: 'dashboard-header' });
        header.innerHTML = `
            <div class="dashboard-title">
                <h1>Analytics Dashboard</h1>
                <p>Your LinkedIn performance insights and metrics</p>
            </div>
            <div class="dashboard-controls">
                <div class="time-period-selector">
                    <button class="chart-control active" data-period="30">30 Days</button>
                    <button class="chart-control" data-period="90">90 Days</button>
                    <button class="chart-control" data-period="365">1 Year</button>
                </div>
                <div class="last-updated">
                    Last updated: ${new Date().toLocaleString()}
                </div>
            </div>
        `;

        // Add event listeners for time period selector
        header.querySelectorAll('.chart-control').forEach(btn => {
            DOM.on(btn, 'click', (e) => {
                header.querySelectorAll('.chart-control').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.updateChartsForPeriod(e.target.dataset.period);
            });
        });

        this.container.appendChild(header);
    }

    /**
     * Render top insights row (Performance Overview, Top Performing Content, Network Insights)
     */
    renderTopInsightsRow() {
        const topRow = DOM.create('div', { className: 'insights-top-row' });

        // Performance Overview Panel
        const performancePanel = this.createPerformanceInsightsPanel();

        // Top Performing Content Panel
        const topContentPanel = this.createTopContentPanel();

        // Network Insights Panel
        const networkPanel = this.createNetworkInsightsPanel();

        topRow.appendChild(performancePanel);
        topRow.appendChild(topContentPanel);
        topRow.appendChild(networkPanel);

        this.container.appendChild(topRow);
    }

    /**
     * Render middle insights row (Engagement Insights, Growth Analysis, AI Recommendations)
     */
    renderMiddleInsightsRow() {
        const middleRow = DOM.create('div', { className: 'insights-middle-row' });

        // Engagement Insights Panel
        const engagementPanel = this.createEngagementInsightsPanel();

        // Growth Analysis Panel
        const growthPanel = this.createGrowthInsightsPanel();

        // AI Recommendations Panel
        const recommendationsPanel = this.createRecommendationsPanel();

        middleRow.appendChild(engagementPanel);
        middleRow.appendChild(growthPanel);
        middleRow.appendChild(recommendationsPanel);

        this.container.appendChild(middleRow);
    }

    /**
     * Render metric cards with AI-Powered Insights header
     */
    renderMetricCards() {
        // Create the AI-Powered Insights section
        const insightsSection = DOM.create('div', { className: 'ai-insights-section' });

        // Add header
        const header = DOM.create('div', { className: 'ai-insights-header' });
        header.innerHTML = `
            <h3>AI-Powered Insights & Recommendations</h3>
            <div class="insights-controls">
                <button class="btn btn-sm" id="refresh-insights">
                    ${this.getIcon('refresh')}
                    Refresh
                </button>
                <button class="btn btn-sm btn-secondary" id="export-insights">
                    ${this.getIcon('download')}
                    Export
                </button>
            </div>
        `;

        insightsSection.appendChild(header);

        // Create metrics row
        const metricsRow = DOM.create('div', { className: 'metrics-row' });
        
        const metricConfigs = [
            {
                key: 'totalConnections',
                title: 'Total Connections',
                icon: 'users',
                color: 'primary',
                format: 'number'
            },
            {
                key: 'totalPosts',
                title: 'Posts Created',
                icon: 'edit',
                color: 'secondary',
                format: 'number'
            },
            {
                key: 'engagementRate',
                title: 'Engagement Rate',
                icon: 'heart',
                color: 'success',
                format: 'percentage'
            },
            {
                key: 'networkGrowth',
                title: 'Network Growth',
                icon: 'trending-up',
                color: 'info',
                format: 'number'
            }
        ];

        metricConfigs.forEach(config => {
            const metricData = this.getMetricData(config.key);
            const card = this.createMetricCard(config, metricData);
            metricsRow.appendChild(card);
        });

        // Add metrics row to insights section
        insightsSection.appendChild(metricsRow);

        // Add the complete insights section to container
        this.container.appendChild(insightsSection);
    }

    /**
     * Create metric card
     */
    createMetricCard(config, data) {
        const card = DOM.create('div', { className: 'metric-card' });
        
        const value = this.formatMetricValue(data.value, config.format);
        const change = data.change || 0;
        const trend = data.trend || 'neutral';
        
        const trendIcon = this.getTrendIcon(trend);
        const trendClass = `metric-change ${trend}`;
        
        card.innerHTML = `
            <div class="metric-header">
                <h3 class="metric-title">${config.title}</h3>
                <div class="metric-icon">
                    ${this.getIcon(config.icon)}
                </div>
            </div>
            <div class="metric-value">${value}</div>
            <div class="${trendClass}">
                ${trendIcon}
                <span>${this.formatChange(change)}</span>
            </div>
        `;

        // Add click handler for drill-down
        DOM.on(card, 'click', () => {
            this.showMetricDetails(config.key, data);
        });

        return card;
    }

    /**
     * Render charts section
     */
    renderCharts() {
        const chartsSection = DOM.create('div', { className: 'charts-section' });
        
        // Main trend chart
        const trendChartContainer = this.createChartContainer('trend-chart', 'Performance Trends', 'full-width');
        chartsSection.appendChild(trendChartContainer);
        
        // Secondary charts row
        const secondaryRow = DOM.create('div', { className: 'chart-row' });
        
        const engagementChart = this.createChartContainer('engagement-chart', 'Engagement Over Time');
        const networkChart = this.createChartContainer('network-chart', 'Network Growth');
        
        secondaryRow.appendChild(engagementChart);
        secondaryRow.appendChild(networkChart);
        chartsSection.appendChild(secondaryRow);

        this.container.appendChild(chartsSection);

        // Render the actual charts
        this.renderTrendChart();
        this.renderEngagementChart();
        this.renderNetworkChart();
    }

    /**
     * Create chart container
     */
    createChartContainer(chartId, title, className = '') {
        const container = DOM.create('div', { className: `chart-container ${className}` });
        container.innerHTML = `
            <div class="chart-header">
                <h3 class="chart-title">${title}</h3>
                <div class="chart-controls">
                    <button class="chart-control active" data-chart="${chartId}" data-type="line">Line</button>
                    <button class="chart-control" data-chart="${chartId}" data-type="bar">Bar</button>
                </div>
            </div>
            <div class="chart-canvas">
                <canvas id="${chartId}"></canvas>
            </div>
        `;

        // Add chart type toggle handlers
        container.querySelectorAll('.chart-control').forEach(btn => {
            DOM.on(btn, 'click', (e) => {
                const controls = container.querySelectorAll('.chart-control');
                controls.forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                
                const chartId = e.target.dataset.chart;
                const chartType = e.target.dataset.type;
                this.updateChartType(chartId, chartType);
            });
        });

        return container;
    }

    /**
     * Render trend chart
     */
    renderTrendChart() {
        console.log('Dashboard: Rendering trend chart, trends:', this.metrics?.trends);

        if (!this.metrics?.trends?.connectionsTrend) {
            console.warn('Dashboard: No trend data available for chart');
            return;
        }

        const trendData = this.metrics.trends.connectionsTrend;

        const chartData = {
            labels: trendData.map(item => item.label),
            datasets: [
                {
                    label: 'New Connections',
                    data: trendData.map(item => item.count),
                    borderColor: APP_CONFIG.charts.colors.primary,
                    backgroundColor: this.addAlpha(APP_CONFIG.charts.colors.primary, 0.1),
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Posts Created',
                    data: this.metrics.trends.postsTrend.map(item => item.count),
                    borderColor: APP_CONFIG.charts.colors.secondary,
                    backgroundColor: this.addAlpha(APP_CONFIG.charts.colors.secondary, 0.1),
                    tension: 0.4,
                    fill: false
                }
            ]
        };

        // Try to render chart, fallback to placeholder if renderer not available
        try {
            if (typeof chartRenderer !== 'undefined' && chartRenderer.renderAreaChart) {
                chartRenderer.renderAreaChart('trend-chart', chartData);
            } else {
                this.renderChartPlaceholder('trend-chart', 'Performance Trends');
            }
        } catch (error) {
            console.warn('Dashboard: Chart rendering failed, showing placeholder:', error);
            this.renderChartPlaceholder('trend-chart', 'Performance Trends');
        }
    }

    /**
     * Render engagement chart
     */
    renderEngagementChart() {
        const engagementData = this.metrics.trends.engagementTrend;
        
        const chartData = {
            labels: engagementData.map(item => item.label),
            datasets: [{
                label: 'Engagement Rate',
                data: engagementData.map(item => item.engagement),
                borderColor: APP_CONFIG.charts.colors.success,
                backgroundColor: this.addAlpha(APP_CONFIG.charts.colors.success, 0.1),
                tension: 0.4,
                fill: true
            }]
        };

        // Try to render chart, fallback to placeholder if renderer not available
        try {
            if (typeof chartRenderer !== 'undefined' && chartRenderer.renderLineChart) {
                chartRenderer.renderLineChart('engagement-chart', chartData);
            } else {
                this.renderChartPlaceholder('engagement-chart', 'Engagement Over Time');
            }
        } catch (error) {
            console.warn('Dashboard: Chart rendering failed, showing placeholder:', error);
            this.renderChartPlaceholder('engagement-chart', 'Engagement Over Time');
        }
    }

    /**
     * Render network chart
     */
    renderNetworkChart() {
        console.log('Dashboard: Rendering network chart, metrics:', this.metrics);

        if (!this.metrics?.network?.topIndustries) {
            console.warn('Dashboard: No network data available for chart');
            return;
        }

        const networkData = this.metrics.network.topIndustries.slice(0, 5);
        console.log('Dashboard: Network data for chart:', networkData);

        const chartData = {
            labels: networkData.map(item => item.name),
            data: networkData.map(item => item.count)
        };

        // Try to render chart, fallback to placeholder if renderer not available
        try {
            if (typeof chartRenderer !== 'undefined' && chartRenderer.renderDoughnutChart) {
                chartRenderer.renderDoughnutChart('network-chart', chartData);
            } else {
                this.renderChartPlaceholder('network-chart', 'Network Growth');
            }
        } catch (error) {
            console.warn('Dashboard: Chart rendering failed, showing placeholder:', error);
            this.renderChartPlaceholder('network-chart', 'Network Growth');
        }
    }

    /**
     * Render chart placeholder when chart renderer is not available
     */
    renderChartPlaceholder(chartId, title) {
        const canvas = document.getElementById(chartId);
        if (!canvas) return;

        const container = canvas.parentElement;
        container.innerHTML = `
            <div class="chart-placeholder">
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,3V21H21V19H5V3H3M9,17H7V10H9V17M13,17H11V7H13V17M17,17H15V13H17V17Z"/>
                </svg>
                <div>
                    <h4>${title}</h4>
                    <p>Chart visualization will appear here when data is loaded</p>
                    <small>Chart.js library required for full functionality</small>
                </div>
            </div>
        `;
    }

    /**
     * Render insights section
     */
    renderInsights() {
        const insightsSection = DOM.create('div', { className: 'insights-section' });
        insightsSection.innerHTML = `
            <div class="insights-header">
                <h3>AI-Powered Insights & Recommendations</h3>
                <div class="insights-controls">
                    <button class="btn btn-sm" id="refresh-insights">
                        ${this.getIcon('refresh')}
                        Refresh
                    </button>
                    <button class="btn btn-sm btn-secondary" id="export-insights">
                        ${this.getIcon('download')}
                        Export
                    </button>
                </div>
            </div>
        `;

        const insightsGrid = DOM.create('div', { className: 'insights-grid' });

        // Create comprehensive insight panels
        const panels = [
            this.createPerformanceInsightsPanel(),
            this.createTopContentPanel(),
            this.createNetworkInsightsPanel(),
            this.createEngagementInsightsPanel(),
            this.createGrowthInsightsPanel(),
            this.createRecommendationsPanel()
        ];

        panels.forEach(panel => insightsGrid.appendChild(panel));
        insightsSection.appendChild(insightsGrid);
        this.container.appendChild(insightsSection);

        // Add event listeners
        DOM.on(DOM.get('refresh-insights'), 'click', () => {
            this.refreshInsights();
        });

        DOM.on(DOM.get('export-insights'), 'click', () => {
            this.exportInsights();
        });
    }

    /**
     * Create recommendations panel
     */
    createRecommendationsPanel() {
        const panel = DOM.create('div', { className: 'recommendations-panel' });
        
        const recommendations = this.generateRecommendations();
        
        panel.innerHTML = `
            <div class="recommendations-header">
                ${this.getIcon('lightbulb')}
                <h3>AI Recommendations</h3>
            </div>
            <div class="recommendations-list">
                ${recommendations.map(rec => `
                    <div class="recommendation-item">
                        <div class="recommendation-priority ${rec.priority}"></div>
                        <div class="recommendation-content">
                            <div class="recommendation-title">${rec.title}</div>
                            <p class="recommendation-description">${rec.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        return panel;
    }

    /**
     * Create performance insights panel
     */
    createPerformanceInsightsPanel() {
        const panel = DOM.create('div', { className: 'insight-panel performance-insights' });

        const performanceData = this.calculatePerformanceInsights();

        panel.innerHTML = `
            <div class="panel-header">
                <h4>Performance Overview</h4>
                <div class="panel-icon">${this.getIcon('trending-up')}</div>
            </div>
            <div class="panel-content">
                <div class="insight-metric">
                    <span class="metric-label">Overall Score</span>
                    <span class="metric-value ${performanceData.scoreClass}">${performanceData.overallScore}/100</span>
                </div>
                <div class="insight-list">
                    ${performanceData.insights.map(insight => `
                        <div class="insight-item ${insight.type}">
                            <div class="insight-icon">${this.getIcon(insight.icon)}</div>
                            <div class="insight-text">${insight.text}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create top content panel
     */
    createTopContentPanel() {
        const panel = DOM.create('div', { className: 'insight-panel top-content' });

        const topPosts = this.getTopPerformingPosts();

        panel.innerHTML = `
            <div class="panel-header">
                <h4>Top Performing Content</h4>
                <div class="panel-icon">${this.getIcon('star')}</div>
            </div>
            <div class="panel-content">
                <div class="posts-list">
                    ${topPosts.map(post => `
                        <div class="post-item">
                            <div class="post-content">${StringUtils.truncate(post.content, 100)}</div>
                            <div class="post-metrics">
                                <div class="post-metric">
                                    ${this.getIcon('heart')}
                                    <span>${post.engagement}%</span>
                                </div>
                                <div class="post-metric">
                                    ${this.getIcon('calendar')}
                                    <span>${DateUtils.relative(post.date)}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="panel-action">
                    <button class="btn btn-sm btn-outline" onclick="window.app.showTab('content')">
                        View Content AI →
                    </button>
                </div>
            </div>
        `;

        return panel;
    }

    // Helper methods
    getMetricData(key) {
        // Provide fallback data if metrics are not available
        if (!this.metrics) {
            console.warn('Dashboard metrics not available, using fallback data');
            return this.getFallbackMetricData(key);
        }

        const pathMap = {
            'totalConnections': 'overview.totalConnections',
            'totalPosts': 'overview.totalPosts',
            'engagementRate': 'engagement.engagementRate',
            'networkGrowth': 'growth.networkGrowth'
        };

        const path = pathMap[key];
        if (!path) return { value: 0, change: 0, trend: 'neutral' };

        const metricData = this.getNestedValue(this.metrics, path);
        if (!metricData) {
            console.warn(`Metric data not found for path: ${path}, using fallback`);
            return this.getFallbackMetricData(key);
        }

        return metricData;
    }

    getFallbackMetricData(key) {
        const fallbackData = {
            'totalConnections': { value: 0, change: 0, trend: 'neutral' },
            'totalPosts': { value: 0, change: 0, trend: 'neutral' },
            'engagementRate': { value: 0, change: 0, trend: 'neutral' },
            'networkGrowth': { value: 0, change: 0, trend: 'neutral' }
        };

        return fallbackData[key] || { value: 0, change: 0, trend: 'neutral' };
    }

    getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => current?.[key], obj);
    }

    formatMetricValue(value, format) {
        switch (format) {
            case 'percentage':
                return NumberUtils.percentage(value);
            case 'number':
                return NumberUtils.format(value);
            default:
                return value?.toString() || '0';
        }
    }

    formatChange(change) {
        if (Math.abs(change) < 0.1) return 'No change';
        const sign = change > 0 ? '+' : '';
        return `${sign}${change.toFixed(1)}%`;
    }

    getTrendIcon(trend) {
        const icons = {
            positive: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>',
            negative: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>',
            neutral: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 12h8"/></svg>'
        };
        return icons[trend] || icons.neutral;
    }

    getIcon(name) {
        const icons = {
            users: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 4c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4M16 14c4.4 0 8 1.8 8 4v2H8v-2c0-2.2 3.6-4 8-4M8.5 4C10.4 4 12 5.6 12 7.5S10.4 11 8.5 11 5 9.4 5 7.5 6.6 4 8.5 4M8.5 13c3 0 5.5 1.2 5.5 2.7V17H3v-1.3C3 14.2 5.5 13 8.5 13z"/></svg>',
            edit: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
            heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
            'trending-up': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>',
            lightbulb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9v1zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17h8v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z"/></svg>',
            calendar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>'
        };
        return icons[name] || '';
    }

    /**
     * Calculate performance insights
     */
    calculatePerformanceInsights() {
        const metrics = this.metrics;
        const insights = [];
        let overallScore = 0;
        let scoreComponents = 0;

        // Network score
        const networkScore = Math.min(100, (metrics.overview.totalConnections.value / 500) * 100);
        overallScore += networkScore;
        scoreComponents++;

        // Engagement score
        const engagementScore = (metrics.engagement.engagementRate.value || 0) * 100;
        overallScore += engagementScore;
        scoreComponents++;

        // Content score
        const contentScore = Math.min(100, (metrics.overview.totalPosts.value / 50) * 100);
        overallScore += contentScore;
        scoreComponents++;

        const finalScore = Math.round(overallScore / scoreComponents);

        // Generate insights based on performance
        if (finalScore >= 80) {
            insights.push({
                type: 'success',
                icon: 'check-circle',
                text: 'Excellent performance! Your LinkedIn presence is strong across all metrics.'
            });
        } else if (finalScore >= 60) {
            insights.push({
                type: 'warning',
                icon: 'alert-circle',
                text: 'Good performance with room for improvement in engagement and content.'
            });
        } else {
            insights.push({
                type: 'error',
                icon: 'x-circle',
                text: 'Performance needs attention. Focus on building connections and creating content.'
            });
        }

        // Add specific insights
        if (metrics.growth.networkGrowth.value > 20) {
            insights.push({
                type: 'success',
                icon: 'trending-up',
                text: 'Strong network growth this month!'
            });
        }

        if (metrics.engagement.engagementRate.value > 0.05) {
            insights.push({
                type: 'success',
                icon: 'heart',
                text: 'Above-average engagement rate on your posts.'
            });
        }

        return {
            overallScore: finalScore,
            scoreClass: finalScore >= 80 ? 'excellent' : finalScore >= 60 ? 'good' : 'needs-improvement',
            insights: insights.slice(0, 3)
        };
    }

    /**
     * Calculate network insights
     */
    calculateNetworkInsights() {
        const connections = this.data.connections || [];
        const insights = [];

        // Calculate diversity score
        const industries = new Set(connections.map(c => c.Position || 'Unknown')).size;
        const companies = new Set(connections.map(c => c.Company || 'Unknown')).size;
        const diversityScore = Math.min(100, ((industries + companies) / connections.length) * 100);

        // Calculate quality score (based on company recognition)
        const recognizedCompanies = ['Microsoft', 'Google', 'Apple', 'Amazon', 'Meta', 'Tesla', 'Netflix'];
        const qualityConnections = connections.filter(c =>
            recognizedCompanies.some(company =>
                (c.Company || '').toLowerCase().includes(company.toLowerCase())
            )
        ).length;
        const qualityScore = Math.min(100, (qualityConnections / connections.length) * 100);

        // Generate insights
        if (diversityScore > 70) {
            insights.push({
                icon: 'award',
                text: 'Excellent network diversity across industries and companies.'
            });
        } else {
            insights.push({
                icon: 'target',
                text: 'Consider connecting with professionals from different industries.'
            });
        }

        if (qualityScore > 30) {
            insights.push({
                icon: 'star',
                text: 'Strong connections with industry-leading companies.'
            });
        }

        insights.push({
            icon: 'users',
            text: `Your network spans ${industries} different industries.`
        });

        return {
            diversityScore: Math.round(diversityScore),
            qualityScore: Math.round(qualityScore),
            insights: insights.slice(0, 3)
        };
    }

    /**
     * Calculate engagement insights
     */
    calculateEngagementInsights() {
        const reactions = this.data.reactions || [];
        const insights = [];

        // Calculate trend
        const recentEngagement = reactions.filter(r => {
            const date = new Date(r.Date);
            const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
            return date >= thirtyDaysAgo;
        }).length;

        const previousEngagement = reactions.filter(r => {
            const date = new Date(r.Date);
            const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);
            const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
            return date >= sixtyDaysAgo && date < thirtyDaysAgo;
        }).length;

        const trendDirection = recentEngagement > previousEngagement ? 'up' :
                              recentEngagement < previousEngagement ? 'down' : 'stable';

        // Generate insights
        if (trendDirection === 'up') {
            insights.push({
                icon: 'trending-up',
                text: 'Your engagement is trending upward this month!'
            });
        } else if (trendDirection === 'down') {
            insights.push({
                icon: 'trending-down',
                text: 'Engagement has decreased. Consider posting more interactive content.'
            });
        }

        // Analyze reaction types
        const reactionTypes = reactions.reduce((acc, r) => {
            acc[r.Type] = (acc[r.Type] || 0) + 1;
            return acc;
        }, {});

        const topReaction = Object.entries(reactionTypes)
            .sort(([,a], [,b]) => b - a)[0];

        if (topReaction) {
            insights.push({
                icon: 'heart',
                text: `Most common reaction: ${topReaction[0]} (${topReaction[1]} times)`
            });
        }

        insights.push({
            icon: 'clock',
            text: 'Best posting times based on your audience activity patterns.'
        });

        return {
            trendClass: trendDirection === 'up' ? 'positive' : trendDirection === 'down' ? 'negative' : 'neutral',
            trendIcon: trendDirection === 'up' ? 'trending-up' : trendDirection === 'down' ? 'trending-down' : 'minus',
            trendText: trendDirection === 'up' ? 'Trending Up' : trendDirection === 'down' ? 'Trending Down' : 'Stable',
            insights: insights.slice(0, 3),
            bestTimes: ['9:00 AM', '1:00 PM', '5:00 PM', '7:00 PM']
        };
    }

    generateRecommendations() {
        const recommendations = [];

        // Analyze metrics and generate recommendations
        if (this.metrics.engagement.engagementRate.value < 0.3) {
            recommendations.push({
                title: 'Improve Content Engagement',
                description: 'Your engagement rate is below average. Try posting more interactive content with questions and calls-to-action.',
                priority: 'high'
            });
        }

        if (this.metrics.growth.networkGrowth.value < 10) {
            recommendations.push({
                title: 'Expand Your Network',
                description: 'Consider connecting with more professionals in your industry to grow your network.',
                priority: 'medium'
            });
        }

        if (this.metrics.content.contentConsistency.value < 0.5) {
            recommendations.push({
                title: 'Post More Consistently',
                description: 'Regular posting helps maintain audience engagement. Aim for 2-3 posts per week.',
                priority: 'medium'
            });
        }

        return recommendations.slice(0, 3); // Show top 3 recommendations
    }

    getTopPerformingPosts() {
        const posts = this.data.posts?.processed || [];
        return posts
            .sort((a, b) => b.engagementScore - a.engagementScore)
            .slice(0, 5)
            .map(post => ({
                content: post.content,
                engagement: (post.engagementScore * 100).toFixed(1),
                date: post.date
            }));
    }

    addAlpha(color, alpha) {
        if (color.startsWith('#')) {
            const hex = color.slice(1);
            const r = parseInt(hex.slice(0, 2), 16);
            const g = parseInt(hex.slice(2, 4), 16);
            const b = parseInt(hex.slice(4, 6), 16);
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
        return color;
    }

    updateChartsForPeriod(period) {
        // Recalculate metrics for the selected period
        // This would involve filtering data by the time period
        console.log(`Updating charts for ${period} days`);
    }

    updateChartType(chartId, chartType) {
        // Update chart visualization type
        console.log(`Updating chart ${chartId} to ${chartType}`);
    }

    showMetricDetails(metricKey, data) {
        // Show detailed view of metric
        console.log(`Showing details for ${metricKey}`, data);
    }

    setupAutoRefresh() {
        // Setup automatic refresh every 5 minutes
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
        
        this.refreshInterval = setInterval(() => {
            this.refreshData();
        }, 5 * 60 * 1000);
    }

    /**
     * Create growth insights panel
     */
    createGrowthInsightsPanel() {
        const panel = DOM.create('div', { className: 'insight-panel growth-insights' });

        const growthData = this.calculateGrowthInsights();

        panel.innerHTML = `
            <div class="panel-header">
                <h4>Growth Analysis</h4>
                <div class="panel-icon">${this.getIcon('trending-up')}</div>
            </div>
            <div class="panel-content">
                <div class="growth-metrics">
                    <div class="growth-metric">
                        <span class="metric-value ${growthData.networkGrowthClass}">${growthData.networkGrowth}%</span>
                        <span class="metric-label">Network Growth</span>
                    </div>
                    <div class="growth-metric">
                        <span class="metric-value ${growthData.contentGrowthClass}">${growthData.contentGrowth}%</span>
                        <span class="metric-label">Content Growth</span>
                    </div>
                </div>
                <div class="insight-list">
                    ${growthData.insights.map(insight => `
                        <div class="insight-item">
                            <div class="insight-icon">${this.getIcon(insight.icon)}</div>
                            <div class="insight-text">${insight.text}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="growth-forecast">
                    <h5>Growth Forecast</h5>
                    <p>${growthData.forecast}</p>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Calculate growth insights
     */
    calculateGrowthInsights() {
        const connections = this.data.connections || [];
        const posts = this.data.posts || [];
        const insights = [];

        // Calculate network growth
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

        const recentConnections = connections.filter(c => {
            const date = new Date(c['Connected On']);
            return date >= thirtyDaysAgo;
        }).length;

        const previousConnections = connections.filter(c => {
            const date = new Date(c['Connected On']);
            return date >= sixtyDaysAgo && date < thirtyDaysAgo;
        }).length;

        const networkGrowth = previousConnections > 0 ?
            Math.round(((recentConnections - previousConnections) / previousConnections) * 100) : 0;

        // Calculate content growth
        const recentPosts = posts.filter(p => {
            const date = new Date(p.Date);
            return date >= thirtyDaysAgo;
        }).length;

        const previousPosts = posts.filter(p => {
            const date = new Date(p.Date);
            return date >= sixtyDaysAgo && date < thirtyDaysAgo;
        }).length;

        const contentGrowth = previousPosts > 0 ?
            Math.round(((recentPosts - previousPosts) / previousPosts) * 100) : 0;

        // Generate insights
        if (networkGrowth > 20) {
            insights.push({
                icon: 'users',
                text: 'Exceptional network growth! You\'re building connections rapidly.'
            });
        } else if (networkGrowth > 0) {
            insights.push({
                icon: 'user-plus',
                text: 'Steady network growth. Consider increasing connection requests.'
            });
        } else {
            insights.push({
                icon: 'user-x',
                text: 'Network growth has stalled. Focus on connecting with new professionals.'
            });
        }

        if (contentGrowth > 50) {
            insights.push({
                icon: 'edit',
                text: 'Great content creation momentum! Keep up the consistent posting.'
            });
        } else if (contentGrowth > 0) {
            insights.push({
                icon: 'file-text',
                text: 'Moderate content growth. Consider posting more frequently.'
            });
        } else {
            insights.push({
                icon: 'file-minus',
                text: 'Content creation has decreased. Aim for 2-3 posts per week.'
            });
        }

        // Growth forecast
        let forecast = 'Based on current trends, ';
        if (networkGrowth > 10 && contentGrowth > 10) {
            forecast += 'you\'re on track for strong continued growth across all metrics.';
        } else if (networkGrowth > 10 || contentGrowth > 10) {
            forecast += 'you have good momentum in some areas. Focus on balanced growth.';
        } else {
            forecast += 'consider increasing activity to accelerate your LinkedIn growth.';
        }

        return {
            networkGrowth: Math.abs(networkGrowth),
            networkGrowthClass: networkGrowth > 10 ? 'positive' : networkGrowth < 0 ? 'negative' : 'neutral',
            contentGrowth: Math.abs(contentGrowth),
            contentGrowthClass: contentGrowth > 10 ? 'positive' : contentGrowth < 0 ? 'negative' : 'neutral',
            insights: insights.slice(0, 3),
            forecast
        };
    }

    /**
     * Refresh insights
     */
    refreshInsights() {
        console.log('Refreshing insights...');
        // Re-render insights section
        const insightsSection = this.container.querySelector('.insights-section');
        if (insightsSection) {
            const insightsGrid = insightsSection.querySelector('.insights-grid');
            if (insightsGrid) {
                // Clear and re-render panels
                insightsGrid.innerHTML = '';
                const panels = [
                    this.createPerformanceInsightsPanel(),
                    this.createTopContentPanel(),
                    this.createNetworkInsightsPanel(),
                    this.createEngagementInsightsPanel(),
                    this.createGrowthInsightsPanel(),
                    this.createRecommendationsPanel()
                ];
                panels.forEach(panel => insightsGrid.appendChild(panel));
            }
        }
    }

    /**
     * Export insights
     */
    exportInsights() {
        try {
            const insights = {
                performance: this.calculatePerformanceInsights(),
                network: this.calculateNetworkInsights(),
                engagement: this.calculateEngagementInsights(),
                growth: this.calculateGrowthInsights(),
                recommendations: this.generateRecommendations(),
                exportDate: new Date().toISOString()
            };

            const jsonContent = JSON.stringify(insights, null, 2);
            const blob = new Blob([jsonContent], { type: 'application/json' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = `linkedin-insights-${DateUtils.format(new Date(), 'yyyy-MM-dd')}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            console.log('Insights exported successfully!');
        } catch (error) {
            console.error('Failed to export insights:', error);
        }
    }

    refreshData() {
        // Refresh dashboard data
        if (this.data) {
            this.render(this.data);
        }
    }

    destroy() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
        
        // Destroy all charts
        this.charts.forEach(chart => chart.destroy());
        this.charts.clear();
    }

    /**
     * Create network insights panel
     */
    createNetworkInsightsPanel() {
        const panel = DOM.create('div', { className: 'insight-panel network-insights' });

        const networkData = this.data?.network || {};
        const connections = networkData.connections || 0;
        const newConnections = networkData.newConnections || 0;
        const connectionGrowth = networkData.connectionGrowth || 0;

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Network Insights</h3>
                <svg class="panel-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V9M19 21H5V3H14V9H19Z"/>
                </svg>
            </div>
            <div class="panel-content">
                <div class="network-stats">
                    <div class="stat-item">
                        <span class="stat-value">${connections.toLocaleString()}</span>
                        <span class="stat-label">Total Connections</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value ${connectionGrowth >= 0 ? 'positive' : 'negative'}">
                            ${connectionGrowth >= 0 ? '+' : ''}${connectionGrowth}%
                        </span>
                        <span class="stat-label">Growth Rate</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${newConnections}</span>
                        <span class="stat-label">New This Month</span>
                    </div>
                </div>
                <div class="network-insights-list">
                    <div class="insight-item">
                        <span class="insight-icon">🎯</span>
                        <span class="insight-text">Your network is growing ${connectionGrowth >= 0 ? 'steadily' : 'slowly'}</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">📈</span>
                        <span class="insight-text">Focus on industry leaders for better reach</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">💡</span>
                        <span class="insight-text">Engage with connections' content to increase visibility</span>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create engagement insights panel
     */
    createEngagementInsightsPanel() {
        const panel = DOM.create('div', { className: 'insight-panel engagement-insights' });

        const engagementData = this.data?.engagement || {};
        const totalEngagement = engagementData.total || 0;
        const engagementRate = engagementData.rate || 0;
        const topEngagementType = engagementData.topType || 'likes';

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Engagement Insights</h3>
                <svg class="panel-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5 2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.04L12,21.35Z"/>
                </svg>
            </div>
            <div class="panel-content">
                <div class="engagement-stats">
                    <div class="stat-item">
                        <span class="stat-value">${totalEngagement.toLocaleString()}</span>
                        <span class="stat-label">Total Engagements</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${engagementRate.toFixed(1)}%</span>
                        <span class="stat-label">Engagement Rate</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${topEngagementType}</span>
                        <span class="stat-label">Top Interaction</span>
                    </div>
                </div>
                <div class="engagement-insights-list">
                    <div class="insight-item">
                        <span class="insight-icon">🔥</span>
                        <span class="insight-text">Your engagement rate is ${engagementRate > 3 ? 'excellent' : engagementRate > 1.5 ? 'good' : 'needs improvement'}</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">⏰</span>
                        <span class="insight-text">Best posting time: 9-11 AM on weekdays</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">📝</span>
                        <span class="insight-text">Posts with questions get 40% more engagement</span>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }
}

// Create global instance
const dashboard = new Dashboard();

// Make available globally
window.Dashboard = Dashboard;
window.dashboard = dashboard;

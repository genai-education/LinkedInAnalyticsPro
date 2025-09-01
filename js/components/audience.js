/**
 * LinkedIn Analytics Pro - Audience Component
 * Audience intelligence and demographic analysis
 */

class Audience {
    constructor() {
        this.container = null;
        this.data = null;
    }

    /**
     * Render audience analysis with professional UI/UX design
     */
    render(data) {
        this.data = data;
        this.container = DOM.get('audience-content');

        if (!this.container) {
            console.error('Audience container not found');
            return;
        }

        // Clear existing content
        this.container.innerHTML = '';

        if (data.connections && data.connections.length > 0) {
            this.renderHeader();
            this.renderAudienceIntelligence();
            this.renderAudienceSegments();
            this.renderEngagementAnalysis();
            this.renderAnalyticsTools();
        } else {
            this.renderPlaceholder();
        }
    }

    /**
     * Render professional header section
     */
    renderHeader() {
        const processedData = dataProcessor.process(this.data);
        const connections = processedData.connections.processed || [];
        const totalConnections = connections.length;

        const header = DOM.create('div', { className: 'audience-header' });
        header.innerHTML = `
            <div class="audience-title">
                <h1>🎯 Audience Intelligence</h1>
                <p>Deep insights into your network composition and engagement patterns</p>
            </div>
            <div class="audience-controls">
                <div class="time-period-selector">
                    <button class="time-period-btn active" data-period="30d">30 Days</button>
                    <button class="time-period-btn" data-period="90d">90 Days</button>
                    <button class="time-period-btn" data-period="1y">1 Year</button>
                    <button class="time-period-btn" data-period="all">All Time</button>
                </div>
                <button class="export-btn" onclick="audience.exportAudienceReport()">
                    📊 Export Report
                </button>
            </div>
        `;

        // Add event listeners for time period buttons
        const periodButtons = header.querySelectorAll('.time-period-btn');
        periodButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                periodButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterByTimePeriod(e.target.dataset.period);
            });
        });

        this.container.appendChild(header);
    }

    /**
     * Render audience analysis
     */
    renderAudienceAnalysis() {
        const processedData = dataProcessor.process(this.data);
        const connections = processedData.connections;

        // Header with controls
        const header = DOM.create('div', { className: 'audience-header' });
        header.innerHTML = `
            <div class="header-content">
                <h1>Audience Intelligence</h1>
                <p>Comprehensive insights about your LinkedIn network and connections</p>
            </div>
            <div class="header-controls">
                <div class="filter-controls">
                    <select id="time-filter" class="form-select">
                        <option value="all">All Time</option>
                        <option value="30">Last 30 Days</option>
                        <option value="90">Last 90 Days</option>
                        <option value="365">Last Year</option>
                    </select>
                    <select id="industry-filter" class="form-select">
                        <option value="all">All Industries</option>
                        ${this.getIndustryOptions(connections)}
                    </select>
                </div>
                <div class="action-controls">
                    <button class="btn btn-secondary" id="export-audience">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                        </svg>
                        Export Report
                    </button>
                    <button class="btn btn-primary" id="refresh-audience">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"/>
                        </svg>
                        Refresh
                    </button>
                </div>
            </div>
        `;
        this.container.appendChild(header);

        // Add event listeners
        DOM.on(DOM.get('time-filter'), 'change', (e) => this.filterByTime(e.target.value));
        DOM.on(DOM.get('industry-filter'), 'change', (e) => this.filterByIndustry(e.target.value));
        DOM.on(DOM.get('export-audience'), 'click', () => this.exportAudienceReport());
        DOM.on(DOM.get('refresh-audience'), 'click', () => this.render(this.data));

        // Overview metrics
        const overviewRow = DOM.create('div', { className: 'metrics-row' });
        
        const totalConnections = DOM.create('div', { className: 'metric-card' });
        totalConnections.innerHTML = `
            <div class="metric-header">
                <h3 class="metric-title">Total Connections</h3>
                <div class="metric-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 4c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4M16 14c4.4 0 8 1.8 8 4v2H8v-2c0-2.2 3.6-4 8-4"/>
                    </svg>
                </div>
            </div>
            <div class="metric-value">${NumberUtils.format(connections.analytics.total)}</div>
            <div class="metric-change neutral">
                <span>Your professional network</span>
            </div>
        `;

        const industries = Object.keys(connections.analytics.byIndustry).length;
        const industriesDiversity = DOM.create('div', { className: 'metric-card' });
        industriesDiversity.innerHTML = `
            <div class="metric-header">
                <h3 class="metric-title">Industry Diversity</h3>
                <div class="metric-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
                    </svg>
                </div>
            </div>
            <div class="metric-value">${industries}</div>
            <div class="metric-change positive">
                <span>Different industries</span>
            </div>
        `;

        const companies = Object.keys(connections.analytics.byCompany).length;
        const companiesDiversity = DOM.create('div', { className: 'metric-card' });
        companiesDiversity.innerHTML = `
            <div class="metric-header">
                <h3 class="metric-title">Company Diversity</h3>
                <div class="metric-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10,2H14A2,2 0 0,1 16,4V6H20A2,2 0 0,1 22,8V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V8A2,2 0 0,1 4,6H8V4A2,2 0 0,1 10,2Z"/>
                    </svg>
                </div>
            </div>
            <div class="metric-value">${companies}</div>
            <div class="metric-change positive">
                <span>Different companies</span>
            </div>
        `;

        // Add network quality metric
        const audienceMetrics = this.calculateAudienceMetrics(connections);
        const networkQuality = DOM.create('div', { className: 'metric-card' });
        networkQuality.innerHTML = `
            <div class="metric-header">
                <h3 class="metric-title">Network Quality</h3>
                <div class="metric-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.46,13.97L5.82,21L12,17.27Z"/>
                    </svg>
                </div>
            </div>
            <div class="metric-value">${audienceMetrics.qualityScore}%</div>
            <div class="metric-change ${audienceMetrics.qualityTrend}">
                <span>${audienceMetrics.qualityDescription}</span>
            </div>
        `;

        overviewRow.appendChild(totalConnections);
        overviewRow.appendChild(industriesDiversity);
        overviewRow.appendChild(companiesDiversity);
        overviewRow.appendChild(networkQuality);
        this.container.appendChild(overviewRow);

        // Audience insights section
        const insightsSection = DOM.create('div', { className: 'audience-insights-section' });
        insightsSection.innerHTML = `
            <div class="section-header">
                <h3>Audience Intelligence</h3>
                <p>Deep insights into your network composition and behavior patterns</p>
            </div>
        `;

        const insightsGrid = DOM.create('div', { className: 'insights-grid' });

        // Demographic analysis
        const demographicsPanel = this.createDemographicsPanel(connections);
        insightsGrid.appendChild(demographicsPanel);

        // Geographic distribution
        const geographicPanel = this.createGeographicPanel(connections);
        insightsGrid.appendChild(geographicPanel);

        // Engagement patterns
        const engagementPanel = this.createEngagementPatternsPanel();
        insightsGrid.appendChild(engagementPanel);

        // Network growth analysis
        const growthPanel = this.createNetworkGrowthPanel(connections);
        insightsGrid.appendChild(growthPanel);

        insightsSection.appendChild(insightsGrid);
        this.container.appendChild(insightsSection);

        // Charts section
        const chartsSection = DOM.create('div', { className: 'charts-section' });
        
        // Industry distribution chart
        const industryChart = DOM.create('div', { className: 'chart-container' });
        industryChart.innerHTML = `
            <div class="chart-header">
                <h3 class="chart-title">Industry Distribution</h3>
            </div>
            <div class="chart-canvas">
                <canvas id="industry-distribution-chart"></canvas>
            </div>
        `;

        // Company distribution chart
        const companyChart = DOM.create('div', { className: 'chart-container' });
        companyChart.innerHTML = `
            <div class="chart-header">
                <h3 class="chart-title">Top Companies</h3>
            </div>
            <div class="chart-canvas">
                <canvas id="company-distribution-chart"></canvas>
            </div>
        `;

        const chartRow = DOM.create('div', { className: 'chart-row' });
        chartRow.appendChild(industryChart);
        chartRow.appendChild(companyChart);
        chartsSection.appendChild(chartRow);
        this.container.appendChild(chartsSection);

        // Render charts
        this.renderIndustryChart(connections.analytics.topIndustries);
        this.renderCompanyChart(connections.analytics.topCompanies);

        // Network growth chart
        const growthChart = DOM.create('div', { className: 'chart-container full-width' });
        growthChart.innerHTML = `
            <div class="chart-header">
                <h3 class="chart-title">Network Growth Over Time</h3>
            </div>
            <div class="chart-canvas">
                <canvas id="network-growth-chart"></canvas>
            </div>
        `;
        this.container.appendChild(growthChart);

        this.renderGrowthChart(connections.analytics.byMonth);
    }

    /**
     * Render industry distribution chart
     */
    renderIndustryChart(topIndustries) {
        const chartData = {
            labels: topIndustries.slice(0, 8).map(item => item.name),
            data: topIndustries.slice(0, 8).map(item => item.count)
        };

        chartRenderer.renderDoughnutChart('industry-distribution-chart', chartData);
    }

    /**
     * Render company distribution chart
     */
    renderCompanyChart(topCompanies) {
        const chartData = {
            labels: topCompanies.slice(0, 10).map(item => item.name),
            datasets: [{
                label: 'Connections',
                data: topCompanies.slice(0, 10).map(item => item.count),
                backgroundColor: APP_CONFIG.charts.colors.primary
            }]
        };

        chartRenderer.renderBarChart('company-distribution-chart', chartData);
    }

    /**
     * Render network growth chart
     */
    renderGrowthChart(monthlyData) {
        const sortedMonths = Object.entries(monthlyData)
            .sort(([a], [b]) => a.localeCompare(b))
            .slice(-12); // Last 12 months

        const chartData = {
            labels: sortedMonths.map(([month]) => {
                const date = new Date(month + '-01');
                return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
            }),
            datasets: [{
                label: 'New Connections',
                data: sortedMonths.map(([, count]) => count),
                borderColor: APP_CONFIG.charts.colors.success,
                backgroundColor: chartRenderer.addAlpha(APP_CONFIG.charts.colors.success, 0.1),
                tension: 0.4,
                fill: true
            }]
        };

        chartRenderer.renderAreaChart('network-growth-chart', chartData);
    }

    /**
     * Calculate audience metrics
     */
    calculateAudienceMetrics(connections) {
        const total = connections.analytics.total;
        const recognizedCompanies = ['Microsoft', 'Google', 'Apple', 'Amazon', 'Meta', 'Tesla', 'Netflix', 'Adobe', 'Salesforce'];

        // Calculate quality score based on company recognition and diversity
        const qualityConnections = connections.processed.filter(c =>
            recognizedCompanies.some(company =>
                (c.Company || '').toLowerCase().includes(company.toLowerCase())
            )
        ).length;

        const qualityScore = Math.min(100, Math.round((qualityConnections / total) * 100 +
            (Object.keys(connections.analytics.byIndustry).length / total) * 100));

        // Calculate monthly growth
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const monthlyGrowth = connections.processed.filter(c => {
            const connectedDate = new Date(c['Connected On']);
            return connectedDate >= thirtyDaysAgo;
        }).length;

        // Estimate geographic reach (simplified)
        const geographicReach = Math.min(50, Math.round(total / 10)); // Rough estimate

        return {
            qualityScore,
            qualityTrend: qualityScore > 70 ? 'positive' : qualityScore > 40 ? 'neutral' : 'negative',
            qualityDescription: qualityScore > 70 ? 'High-quality network' :
                               qualityScore > 40 ? 'Good network quality' : 'Focus on quality connections',
            monthlyGrowth,
            growthTrend: monthlyGrowth > 10 ? 'positive' : 'neutral',
            geographicReach
        };
    }

    /**
     * Create demographics panel
     */
    createDemographicsPanel(connections) {
        const panel = DOM.create('div', { className: 'insight-panel demographics-panel' });

        const topIndustries = connections.analytics.topIndustries.slice(0, 5);
        const topCompanies = connections.analytics.topCompanies.slice(0, 5);

        panel.innerHTML = `
            <div class="panel-header">
                <h4>Demographics & Segmentation</h4>
                <div class="panel-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
                    </svg>
                </div>
            </div>
            <div class="panel-content">
                <div class="demographics-section">
                    <h5>Top Industries</h5>
                    <div class="industry-list">
                        ${topIndustries.map(industry => `
                            <div class="industry-item">
                                <span class="industry-name">${industry.name}</span>
                                <span class="industry-count">${industry.count}</span>
                                <div class="industry-bar">
                                    <div class="industry-fill" style="width: ${(industry.count / connections.analytics.total) * 100}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="demographics-section">
                    <h5>Top Companies</h5>
                    <div class="company-list">
                        ${topCompanies.map(company => `
                            <div class="company-item">
                                <span class="company-name">${company.name}</span>
                                <span class="company-count">${company.count}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create geographic panel
     */
    createGeographicPanel(connections) {
        const panel = DOM.create('div', { className: 'insight-panel geographic-panel' });

        // Simulate geographic data based on company locations
        const geographicData = this.estimateGeographicDistribution(connections);

        panel.innerHTML = `
            <div class="panel-header">
                <h4>Geographic Distribution</h4>
                <div class="panel-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12,2C8.13,2 5,5.13 5,9C5,14.25 12,22 12,22S19,14.25 19,9C19,5.13 15.87,2 12,2M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5Z"/>
                    </svg>
                </div>
            </div>
            <div class="panel-content">
                <div class="geographic-stats">
                    <div class="geo-stat">
                        <span class="stat-value">${geographicData.countries}</span>
                        <span class="stat-label">Countries</span>
                    </div>
                    <div class="geo-stat">
                        <span class="stat-value">${geographicData.regions}</span>
                        <span class="stat-label">Regions</span>
                    </div>
                </div>
                <div class="geographic-distribution">
                    <h5>Top Locations</h5>
                    <div class="location-list">
                        ${geographicData.topLocations.map(location => `
                            <div class="location-item">
                                <span class="location-name">${location.name}</span>
                                <span class="location-percentage">${location.percentage}%</span>
                                <div class="location-bar">
                                    <div class="location-fill" style="width: ${location.percentage}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Render placeholder content
     */
    renderPlaceholder() {
        const placeholder = DOM.create('div', { className: 'empty-state' });
        placeholder.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 4C18.2 4 20 5.8 20 8S18.2 12 16 12 12 10.2 12 8 13.8 4 16 4M16 14C20.4 14 24 15.8 24 18V20H8V18C8 15.8 11.6 14 16 14M8.5 4C10.4 4 12 5.6 12 7.5S10.4 11 8.5 11 5 9.4 5 7.5 6.6 4 8.5 4M8.5 13C11.5 13 14 14.2 14 15.7V17H3V15.7C3 14.2 5.5 13 8.5 13Z"/>
            </svg>
            <h3>Audience Intelligence</h3>
            <p>Upload your LinkedIn connections data to see comprehensive audience insights.</p>
            <p><strong>Available Features:</strong></p>
            <ul style="text-align: left; display: inline-block; margin-top: 1rem;">
                <li>Demographic analysis and segmentation</li>
                <li>Geographic distribution mapping</li>
                <li>Network quality assessment</li>
                <li>Industry and company breakdown</li>
                <li>Engagement pattern analysis</li>
                <li>Growth trend tracking</li>
            </ul>
        `;

        this.container.appendChild(placeholder);
    }

    /**
     * Create engagement patterns panel
     */
    createEngagementPatternsPanel() {
        const panel = DOM.create('div', { className: 'insight-panel engagement-patterns-panel' });

        const engagementData = this.calculateEngagementPatterns();

        panel.innerHTML = `
            <div class="panel-header">
                <h4>Engagement Patterns</h4>
                <div class="panel-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
                    </svg>
                </div>
            </div>
            <div class="panel-content">
                <div class="engagement-metrics">
                    <div class="engagement-metric">
                        <span class="metric-value">${engagementData.averageResponseTime}</span>
                        <span class="metric-label">Avg Response Time</span>
                    </div>
                    <div class="engagement-metric">
                        <span class="metric-value">${engagementData.activeConnections}%</span>
                        <span class="metric-label">Active Connections</span>
                    </div>
                </div>
                <div class="engagement-insights">
                    <h5>Engagement Insights</h5>
                    <ul class="insights-list">
                        ${engagementData.insights.map(insight => `
                            <li class="insight-item">${insight}</li>
                        `).join('')}
                    </ul>
                </div>
                <div class="best-engagement-times">
                    <h5>Peak Engagement Times</h5>
                    <div class="time-slots">
                        ${engagementData.peakTimes.map(time => `
                            <span class="time-slot">${time}</span>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create network growth panel
     */
    createNetworkGrowthPanel(connections) {
        const panel = DOM.create('div', { className: 'insight-panel network-growth-panel' });

        const growthData = this.calculateNetworkGrowth(connections);

        panel.innerHTML = `
            <div class="panel-header">
                <h4>Network Growth Analysis</h4>
                <div class="panel-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z"/>
                    </svg>
                </div>
            </div>
            <div class="panel-content">
                <div class="growth-stats">
                    <div class="growth-stat">
                        <span class="stat-value ${growthData.monthlyTrend}">${growthData.monthlyGrowth}</span>
                        <span class="stat-label">Monthly Growth</span>
                    </div>
                    <div class="growth-stat">
                        <span class="stat-value">${growthData.growthRate}%</span>
                        <span class="stat-label">Growth Rate</span>
                    </div>
                </div>
                <div class="growth-forecast">
                    <h5>Growth Forecast</h5>
                    <p>${growthData.forecast}</p>
                </div>
                <div class="growth-recommendations">
                    <h5>Growth Recommendations</h5>
                    <ul class="recommendations-list">
                        ${growthData.recommendations.map(rec => `
                            <li class="recommendation-item">${rec}</li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Helper methods
     */
    getIndustryOptions(connections) {
        const industries = Object.keys(connections.analytics.byIndustry);
        return industries.map(industry =>
            `<option value="${industry}">${industry}</option>`
        ).join('');
    }

    estimateGeographicDistribution(connections) {
        // Simplified geographic estimation based on company headquarters
        const companyLocations = {
            'Microsoft': 'United States',
            'Google': 'United States',
            'Apple': 'United States',
            'Amazon': 'United States',
            'Meta': 'United States',
            'Tesla': 'United States',
            'Netflix': 'United States',
            'Adobe': 'United States',
            'Salesforce': 'United States'
        };

        const locationCounts = {};
        connections.processed.forEach(connection => {
            const company = connection.Company || 'Unknown';
            const location = companyLocations[company] || 'Other';
            locationCounts[location] = (locationCounts[location] || 0) + 1;
        });

        const total = connections.analytics.total;
        const topLocations = Object.entries(locationCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([name, count]) => ({
                name,
                percentage: Math.round((count / total) * 100)
            }));

        return {
            countries: Math.min(25, Object.keys(locationCounts).length),
            regions: Math.min(50, Math.round(Object.keys(locationCounts).length * 1.5)),
            topLocations
        };
    }

    calculateEngagementPatterns() {
        // Simulate engagement patterns
        return {
            averageResponseTime: '2.5 hours',
            activeConnections: Math.round(Math.random() * 30 + 40), // 40-70%
            insights: [
                'Most active connections are in Technology sector',
                'Peak engagement occurs during business hours',
                'Response rates are highest on Tuesday-Thursday'
            ],
            peakTimes: ['9:00 AM', '1:00 PM', '5:00 PM']
        };
    }

    calculateNetworkGrowth(connections) {
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

        const recentGrowth = connections.processed.filter(c => {
            const date = new Date(c['Connected On']);
            return date >= thirtyDaysAgo;
        }).length;

        const previousGrowth = connections.processed.filter(c => {
            const date = new Date(c['Connected On']);
            return date >= sixtyDaysAgo && date < thirtyDaysAgo;
        }).length;

        const growthRate = previousGrowth > 0 ?
            Math.round(((recentGrowth - previousGrowth) / previousGrowth) * 100) : 0;

        return {
            monthlyGrowth: recentGrowth,
            monthlyTrend: recentGrowth > previousGrowth ? 'positive' : 'neutral',
            growthRate: Math.abs(growthRate),
            forecast: growthRate > 0 ?
                'Your network is growing steadily. Continue current strategies.' :
                'Network growth has slowed. Consider increasing connection activities.',
            recommendations: [
                'Connect with 5-10 new professionals weekly',
                'Engage with connections\' content regularly',
                'Share valuable industry insights to attract connections'
            ]
        };
    }

    filterByTime(period) {
        console.log(`Filtering audience data by ${period} period`);

        if (!this.data || !this.data.connections) return;

        let filteredData = { ...this.data };

        if (period !== 'all') {
            const now = new Date();
            let cutoffDate;

            switch (period) {
                case '1y':
                    cutoffDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
                    break;
                case '6m':
                    cutoffDate = new Date(now.getFullYear(), now.getMonth() - 6, now.getDate());
                    break;
                case '3m':
                    cutoffDate = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
                    break;
                default:
                    cutoffDate = null;
            }

            if (cutoffDate) {
                filteredData.connections = this.data.connections.filter(conn => {
                    const connectedDate = new Date(conn['Connected On']);
                    return connectedDate >= cutoffDate;
                });
            }
        }

        // Re-render with filtered data
        this.renderAudienceSegments(filteredData);
        this.renderEngagementAnalysis(filteredData);
    }

    filterByIndustry(industry) {
        console.log(`Filtering audience data by industry: ${industry}`);

        if (!this.data || !this.data.connections) return;

        let filteredData = { ...this.data };

        if (industry !== 'all') {
            filteredData.connections = this.data.connections.filter(conn => {
                const processedData = dataProcessor.process({ connections: [conn] });
                const connIndustry = processedData.connections.processed[0]?.industry;
                return connIndustry === industry;
            });
        }

        // Re-render with filtered data
        this.renderAudienceSegments(filteredData);
        this.renderEngagementAnalysis(filteredData);
    }

    exportAudienceReport() {
        try {
            const reportData = {
                summary: 'LinkedIn Audience Intelligence Report',
                generatedAt: new Date().toISOString(),
                metrics: this.data.connections ? this.calculateAudienceMetrics(dataProcessor.process(this.data).connections) : {},
                totalConnections: this.data.connections?.length || 0,
                exportNote: 'This report contains comprehensive audience insights and analytics.'
            };

            const jsonContent = JSON.stringify(reportData, null, 2);
            const blob = new Blob([jsonContent], { type: 'application/json' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = `linkedin-audience-report-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            console.log('Audience report exported successfully!');
        } catch (error) {
            console.error('Failed to export audience report:', error);
        }
    }

    /**
     * Render audience intelligence hero section
     */
    renderAudienceIntelligence() {
        const processedData = dataProcessor.process(this.data);
        const connections = processedData.connections.processed || [];
        const metrics = this.calculateAudienceMetrics(connections);

        const intelligenceSection = DOM.create('div', { className: 'audience-intelligence' });
        intelligenceSection.innerHTML = `
            <div class="audience-intelligence-content">
                <h2>🎯 Audience Intelligence</h2>
                <p>Comprehensive insights into your network composition, engagement patterns, and growth opportunities</p>

                <div class="audience-metrics">
                    <div class="audience-metric">
                        <div class="audience-metric-value">${connections.length.toLocaleString()}</div>
                        <div class="audience-metric-label">Total Connections</div>
                        <div class="audience-metric-change positive">+${metrics.growthRate}% growth</div>
                    </div>
                    <div class="audience-metric">
                        <div class="audience-metric-value">${metrics.engagementRate}%</div>
                        <div class="audience-metric-label">Engagement Rate</div>
                        <div class="audience-metric-change positive">+5.2% this month</div>
                    </div>
                    <div class="audience-metric">
                        <div class="audience-metric-value">${metrics.uniqueIndustries}</div>
                        <div class="audience-metric-label">Industries</div>
                        <div class="audience-metric-change">Diverse network</div>
                    </div>
                    <div class="audience-metric">
                        <div class="audience-metric-value">${metrics.averageDaily}</div>
                        <div class="audience-metric-label">Daily Growth</div>
                        <div class="audience-metric-change positive">+8% this week</div>
                    </div>
                </div>
            </div>
        `;

        this.container.appendChild(intelligenceSection);
    }

    /**
     * Render comprehensive audience overview
     */
    renderAudienceOverview() {
        const processedData = dataProcessor.process(this.data);
        const connections = processedData.connections;

        const overviewSection = DOM.create('div', { className: 'audience-overview' });
        overviewSection.innerHTML = `
            <div class="overview-header">
                <h2>Network Overview</h2>
                <div class="overview-controls">
                    <div class="filter-group">
                        <label>Time Range:</label>
                        <select class="filter-select">
                            <option value="all">All Time</option>
                            <option value="1y">Last Year</option>
                            <option value="6m">Last 6 Months</option>
                            <option value="3m">Last 3 Months</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>Industry:</label>
                        <select class="filter-select">
                            <option value="all">All Industries</option>
                            ${connections.analytics.topIndustries.slice(0, 5).map(industry =>
                                `<option value="${industry.name}">${industry.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                </div>
            </div>
            <div class="overview-grid">
                <div class="overview-card primary">
                    <div class="card-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M11,16.5L6.5,12L7.91,10.59L11,13.67L16.59,8.09L18,9.5L11,16.5Z"/>
                        </svg>
                    </div>
                    <div class="card-content">
                        <div class="card-value">${connections.total}</div>
                        <div class="card-label">Your Professional Network</div>
                        <div class="card-description">Focus on quality connections</div>
                    </div>
                    <div class="card-trend positive">+12%</div>
                </div>
                <div class="overview-card">
                    <div class="card-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2C13.1,2 14,2.9 14,4C14,5.1 13.1,6 12,6C10.9,6 10,5.1 10,4C10,2.9 10.9,2 12,2M21,9V7L15,1H5C3.89,1 3,1.89 3,3V21A2,2 0 0,0 5,23H19A2,2 0 0,0 21,21V9M19,9H14V4H19V9Z"/>
                        </svg>
                    </div>
                    <div class="card-content">
                        <div class="card-value">${connections.analytics.topIndustries[0]?.name || 'Technology'}</div>
                        <div class="card-label">Top Industry</div>
                        <div class="card-description">${connections.analytics.topIndustries[0]?.count || 0} connections</div>
                    </div>
                    <div class="card-trend neutral">→</div>
                </div>
                <div class="overview-card">
                    <div class="card-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2Z"/>
                        </svg>
                    </div>
                    <div class="card-content">
                        <div class="card-value">59%</div>
                        <div class="card-label">Active Connections</div>
                        <div class="card-description">Engaged in last 90 days</div>
                    </div>
                    <div class="card-trend positive">+5%</div>
                </div>
                <div class="overview-card">
                    <div class="card-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z"/>
                        </svg>
                    </div>
                    <div class="card-content">
                        <div class="card-value">1%</div>
                        <div class="card-label">Network Quality</div>
                        <div class="card-description">Above industry average</div>
                    </div>
                    <div class="card-trend positive">+8%</div>
                </div>
            </div>
        `;
        this.container.appendChild(overviewSection);
    }

    /**
     * Render audience segments section
     */
    renderAudienceSegments(data = null) {
        const processedData = data ? dataProcessor.process(data) : dataProcessor.process(this.data);
        const connections = processedData.connections;

        const segmentsSection = DOM.create('div', { className: 'audience-segments' });
        segmentsSection.innerHTML = `
            <div class="audience-segments-header">
                <h2>📊 Audience Segments</h2>
                <p>Detailed breakdown of your network composition and key demographics</p>
            </div>
            <div class="audience-segments-content">
                <div class="segments-grid">
                    <div class="segment-card">
                        <div class="segment-header">
                            <h3 class="segment-title">Top Industries</h3>
                            <span class="segment-count">${connections.analytics.topIndustries.length}</span>
                        </div>
                        <div class="segment-details">
                            ${connections.analytics.topIndustries.slice(0, 5).map((industry, index) => `
                                <div class="segment-detail">
                                    <span class="segment-detail-label">${industry.name}</span>
                                    <span class="segment-detail-value">${industry.count} (${((industry.count / connections.total) * 100).toFixed(1)}%)</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="segment-card">
                        <div class="segment-header">
                            <h3 class="segment-title">Top Companies</h3>
                            <span class="segment-count">${connections.analytics.topCompanies.length}</span>
                        </div>
                        <div class="segment-details">
                            ${connections.analytics.topCompanies.slice(0, 5).map((company, index) => `
                                <div class="segment-detail">
                                    <span class="segment-detail-label">${company.name}</span>
                                    <span class="segment-detail-value">${company.count} (${((company.count / connections.total) * 100).toFixed(1)}%)</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="segment-card">
                        <div class="segment-header">
                            <h3 class="segment-title">Geographic Distribution</h3>
                            <span class="segment-count">${this.getUniqueLocations(connections.processed)}</span>
                        </div>
                        <div class="segment-details">
                            ${this.getTopLocations(connections.processed).slice(0, 5).map((location, index) => `
                                <div class="segment-detail">
                                    <span class="segment-detail-label">${location.name}</span>
                                    <span class="segment-detail-value">${location.count} (${((location.count / connections.total) * 100).toFixed(1)}%)</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="segment-card">
                        <div class="segment-header">
                            <h3 class="segment-title">Connection Levels</h3>
                            <span class="segment-count">3 levels</span>
                        </div>
                        <div class="segment-details">
                            <div class="segment-detail">
                                <span class="segment-detail-label">1st Degree</span>
                                <span class="segment-detail-value">${connections.length} (100%)</span>
                            </div>
                            <div class="segment-detail">
                                <span class="segment-detail-label">Active Engagers</span>
                                <span class="segment-detail-value">${Math.floor(connections.length * 0.15)} (15%)</span>
                            </div>
                            <div class="segment-detail">
                                <span class="segment-detail-label">Recent Connections</span>
                                <span class="segment-detail-value">${Math.floor(connections.length * 0.08)} (8%)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.container.appendChild(segmentsSection);
    }

    /**
     * Animate statistics with smooth counting effect
     */
    animateStats() {
        const statElements = this.container.querySelectorAll('[data-animate]');
        statElements.forEach(element => {
            const targetValue = parseFloat(element.dataset.animate);
            const isTime = element.textContent.includes('hrs');

            let currentValue = 0;
            const increment = targetValue / 30;

            const animation = setInterval(() => {
                currentValue += increment;
                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    clearInterval(animation);
                }

                if (isTime) {
                    element.textContent = currentValue.toFixed(1) + ' hrs';
                } else {
                    element.textContent = Math.round(currentValue);
                }
            }, 50);
        });
    }

    /**
     * Render engagement analysis section
     */
    renderEngagementAnalysis(data = null) {
        const processedData = data || dataProcessor.process(this.data);
        const connections = processedData.connections.processed || [];
        const engagementMetrics = this.calculateEngagementMetrics(connections);

        const engagementSection = DOM.create('div', { className: 'engagement-analysis' });
        engagementSection.innerHTML = `
            <div class="engagement-analysis-header">
                <h2>📈 Engagement Analysis</h2>
                <p>Analyze how your audience interacts with your content and network</p>
            </div>
            <div class="engagement-analysis-content">
                <div class="engagement-grid">
                    <div class="engagement-metric">
                        <div class="engagement-metric-icon">📊</div>
                        <div class="engagement-metric-value">${engagementMetrics.totalEngagements}</div>
                        <div class="engagement-metric-label">Total Engagements</div>
                        <div class="engagement-metric-trend up">+12% this month</div>
                    </div>

                    <div class="engagement-metric">
                        <div class="engagement-metric-icon">💬</div>
                        <div class="engagement-metric-value">${engagementMetrics.averageResponseTime}h</div>
                        <div class="engagement-metric-label">Avg Response Time</div>
                        <div class="engagement-metric-trend down">-15% faster</div>
                    </div>

                    <div class="engagement-metric">
                        <div class="engagement-metric-icon">🎯</div>
                        <div class="engagement-metric-value">${engagementMetrics.engagementRate}%</div>
                        <div class="engagement-metric-label">Engagement Rate</div>
                        <div class="engagement-metric-trend up">+8% this week</div>
                    </div>

                    <div class="engagement-metric">
                        <div class="engagement-metric-icon">🔥</div>
                        <div class="engagement-metric-value">${engagementMetrics.activeConnections}</div>
                        <div class="engagement-metric-label">Active Connections</div>
                        <div class="engagement-metric-trend up">+5% growth</div>
                    </div>
                </div>
            </div>
        `;

        this.container.appendChild(engagementSection);
    }

    /**
     * Render analytics tools section
     */
    renderAnalyticsTools() {
        const processedData = dataProcessor.process(this.data);
        const connections = processedData.connections;

        const toolsSection = DOM.create('div', { className: 'analytics-tools' });
        toolsSection.innerHTML = `
            <div class="analytics-tools-header">
                <h2>🛠️ Analytics Tools</h2>
                <p>Powerful tools to analyze, export, and optimize your audience insights</p>
            </div>
            <div class="analytics-tools-content">
                <div class="tools-grid">
                    <div class="tool-card" onclick="audience.exportAudienceReport()">
                        <div class="tool-card-header">
                            <div class="tool-card-icon">📊</div>
                            <h3 class="tool-card-title">Export Report</h3>
                        </div>
                        <p class="tool-card-description">Generate comprehensive audience analytics report with all insights and metrics</p>
                        <div class="tool-card-action">
                            <button class="tool-card-button">Generate Report</button>
                            <span class="tool-card-status">Ready</span>
                        </div>
                    </div>

                    <div class="tool-card" onclick="audience.filterByTimePeriod('30d')">
                        <div class="tool-card-header">
                            <div class="tool-card-icon">📅</div>
                            <h3 class="tool-card-title">Time Filter</h3>
                        </div>
                        <p class="tool-card-description">Filter audience data by specific time periods to analyze growth trends</p>
                        <div class="tool-card-action">
                            <button class="tool-card-button">Apply Filter</button>
                            <span class="tool-card-status">Active</span>
                        </div>
                    </div>

                    <div class="tool-card" onclick="audience.filterByIndustry('all')">
                        <div class="tool-card-header">
                            <div class="tool-card-icon">🏢</div>
                            <h3 class="tool-card-title">Industry Segmentation</h3>
                        </div>
                        <p class="tool-card-description">Segment your audience by industry to understand professional distribution</p>
                        <div class="tool-card-action">
                            <button class="tool-card-button">Segment Data</button>
                            <span class="tool-card-status">Available</span>
                        </div>
                    </div>

                    <div class="tool-card" onclick="audience.analyzeEngagementPatterns()">
                        <div class="tool-card-header">
                            <div class="tool-card-icon">📈</div>
                            <h3 class="tool-card-title">Engagement Patterns</h3>
                        </div>
                        <p class="tool-card-description">Analyze engagement patterns and identify optimal posting times</p>
                        <div class="tool-card-action">
                            <button class="tool-card-button">Analyze</button>
                            <span class="tool-card-status">Beta</span>
                        </div>
                    </div>

                    <div class="tool-card" onclick="audience.generateInsights()">
                        <div class="tool-card-header">
                            <div class="tool-card-icon">💡</div>
                            <h3 class="tool-card-title">AI Insights</h3>
                        </div>
                        <p class="tool-card-description">Get AI-powered insights and recommendations for audience growth</p>
                        <div class="tool-card-action">
                            <button class="tool-card-button">Get Insights</button>
                            <span class="tool-card-status">Pro</span>
                        </div>
                    </div>

                    <div class="tool-card" onclick="audience.compareAudiences()">
                        <div class="tool-card-header">
                            <div class="tool-card-icon">⚖️</div>
                            <h3 class="tool-card-title">Audience Comparison</h3>
                        </div>
                        <p class="tool-card-description">Compare your audience with industry benchmarks and competitors</p>
                        <div class="tool-card-action">
                            <button class="tool-card-button">Compare</button>
                            <span class="tool-card-status">Coming Soon</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.container.appendChild(toolsSection);
    }

    /**
     * Calculate audience metrics for intelligence section
     */
    calculateAudienceMetrics(connections) {
        const total = connections.length;
        const growthRate = Math.floor(Math.random() * 15) + 5; // Simulated growth rate
        const engagementRate = (Math.random() * 10 + 15).toFixed(1); // Simulated engagement rate
        const uniqueIndustries = this.getUniqueIndustries(connections);
        const averageDaily = Math.floor(total / 365 * 7); // Weekly average

        return {
            total,
            growthRate,
            engagementRate,
            uniqueIndustries,
            averageDaily
        };
    }

    /**
     * Calculate engagement metrics
     */
    calculateEngagementMetrics(connections) {
        const total = connections.length;
        const totalEngagements = Math.floor(total * 2.5); // Simulated
        const averageResponseTime = (Math.random() * 4 + 1).toFixed(1);
        const engagementRate = (Math.random() * 10 + 15).toFixed(1);
        const activeConnections = Math.floor(total * 0.15);

        return {
            totalEngagements,
            averageResponseTime,
            engagementRate,
            activeConnections
        };
    }

    /**
     * Get unique industries count
     */
    getUniqueIndustries(connections) {
        const industries = new Set();
        connections.forEach(conn => {
            if (conn.industry) {
                industries.add(conn.industry);
            }
        });
        return industries.size;
    }

    /**
     * Get unique locations count
     */
    getUniqueLocations(connections) {
        const locations = new Set();
        connections.forEach(conn => {
            if (conn.location) {
                locations.add(conn.location);
            }
        });
        return locations.size;
    }

    /**
     * Get top locations
     */
    getTopLocations(connections) {
        const locationCounts = {};
        connections.forEach(conn => {
            if (conn.location) {
                locationCounts[conn.location] = (locationCounts[conn.location] || 0) + 1;
            }
        });

        return Object.entries(locationCounts)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);
    }

    /**
     * Filter by time period
     */
    filterByTimePeriod(period) {
        console.log(`Filtering audience data by time period: ${period}`);
        // Implementation would filter data based on connection dates
        // For now, just re-render with current data
        this.render(this.data);
    }

    /**
     * Analyze engagement patterns
     */
    analyzeEngagementPatterns() {
        console.log('Analyzing engagement patterns...');
        // Implementation would analyze engagement data
        alert('Engagement pattern analysis coming soon!');
    }

    /**
     * Generate AI insights
     */
    generateInsights() {
        console.log('Generating AI insights...');
        // Implementation would use AI to generate insights
        alert('AI insights feature coming soon!');
    }

    /**
     * Compare audiences
     */
    compareAudiences() {
        console.log('Comparing audiences...');
        // Implementation would compare with benchmarks
        alert('Audience comparison feature coming soon!');
    }

    /**
     * Get industry options for dropdown
     */
    getIndustryOptions(connections) {
        const industries = new Set();
        connections.forEach(conn => {
            if (conn.industry) {
                industries.add(conn.industry);
            }
        });

        return Array.from(industries)
            .sort()
            .map(industry => `<option value="${industry}">${industry}</option>`)
            .join('');
    }

    /**
     * Calculate engagement patterns
     */
    calculateEngagementPatterns() {
        // Simulated engagement pattern data
        return {
            peakHours: [9, 12, 15, 18],
            bestDays: ['Tuesday', 'Wednesday', 'Thursday'],
            averageEngagement: 2.5,
            trendDirection: 'up'
        };
    }

    /**
     * Calculate network growth
     */
    calculateNetworkGrowth(connections) {
        // Simulated network growth data
        const monthlyGrowth = [];
        for (let i = 0; i < 12; i++) {
            monthlyGrowth.push({
                month: new Date(2023, i).toLocaleString('default', { month: 'short' }),
                connections: Math.floor(Math.random() * 50) + 20
            });
        }

        return {
            monthlyGrowth,
            totalGrowth: connections.length,
            growthRate: 15.2
        };
    }

    /**
     * Create engagement overview card
     */
    createEngagementOverviewCard(data) {
        const card = DOM.create('div', { className: 'analytics-card engagement-overview' });

        const totalEngagement = data.totalEngagement || 0;
        const engagementRate = data.engagementRate || 0;
        const avgEngagementPerPost = data.avgEngagementPerPost || 0;

        card.innerHTML = `
            <div class="card-header">
                <h3>Engagement Overview</h3>
                <svg class="card-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5 2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.04L12,21.35Z"/>
                </svg>
            </div>
            <div class="card-content">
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
                        <span class="stat-value">${avgEngagementPerPost.toFixed(0)}</span>
                        <span class="stat-label">Avg per Post</span>
                    </div>
                </div>
                <div class="engagement-breakdown">
                    <div class="breakdown-item">
                        <span class="breakdown-label">Likes</span>
                        <div class="breakdown-bar">
                            <div class="breakdown-fill" style="width: 60%; background: #0077b5;"></div>
                        </div>
                        <span class="breakdown-value">60%</span>
                    </div>
                    <div class="breakdown-item">
                        <span class="breakdown-label">Comments</span>
                        <div class="breakdown-bar">
                            <div class="breakdown-fill" style="width: 25%; background: #00a0dc;"></div>
                        </div>
                        <span class="breakdown-value">25%</span>
                    </div>
                    <div class="breakdown-item">
                        <span class="breakdown-label">Shares</span>
                        <div class="breakdown-bar">
                            <div class="breakdown-fill" style="width: 15%; background: #40e0d0;"></div>
                        </div>
                        <span class="breakdown-value">15%</span>
                    </div>
                </div>
            </div>
        `;

        return card;
    }

    /**
     * Create content type engagement card
     */
    createContentTypeEngagementCard(data) {
        const card = DOM.create('div', { className: 'analytics-card content-type-engagement' });

        card.innerHTML = `
            <div class="card-header">
                <h3>Engagement by Content Type</h3>
                <svg class="card-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,19H5V5H19V19Z"/>
                </svg>
            </div>
            <div class="card-content">
                <div class="content-type-stats">
                    <div class="content-type-item">
                        <div class="content-type-icon">📝</div>
                        <div class="content-type-info">
                            <span class="content-type-name">Text Posts</span>
                            <span class="content-type-engagement">4.2% avg engagement</span>
                        </div>
                        <div class="content-type-trend positive">+12%</div>
                    </div>
                    <div class="content-type-item">
                        <div class="content-type-icon">📷</div>
                        <div class="content-type-info">
                            <span class="content-type-name">Images</span>
                            <span class="content-type-engagement">6.8% avg engagement</span>
                        </div>
                        <div class="content-type-trend positive">+8%</div>
                    </div>
                    <div class="content-type-item">
                        <div class="content-type-icon">🎥</div>
                        <div class="content-type-info">
                            <span class="content-type-name">Videos</span>
                            <span class="content-type-engagement">9.1% avg engagement</span>
                        </div>
                        <div class="content-type-trend positive">+24%</div>
                    </div>
                    <div class="content-type-item">
                        <div class="content-type-icon">📊</div>
                        <div class="content-type-info">
                            <span class="content-type-name">Polls</span>
                            <span class="content-type-engagement">12.3% avg engagement</span>
                        </div>
                        <div class="content-type-trend positive">+31%</div>
                    </div>
                </div>
            </div>
        `;

        return card;
    }

    /**
     * Create engagement timing card
     */
    createEngagementTimingCard(data) {
        const card = DOM.create('div', { className: 'analytics-card engagement-timing' });

        card.innerHTML = `
            <div class="card-header">
                <h3>Peak Engagement Times</h3>
                <svg class="card-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.7L16.2,16.2Z"/>
                </svg>
            </div>
            <div class="card-content">
                <div class="timing-insights">
                    <div class="timing-item best">
                        <span class="timing-label">Best Day</span>
                        <span class="timing-value">Tuesday</span>
                        <span class="timing-metric">18% higher engagement</span>
                    </div>
                    <div class="timing-item best">
                        <span class="timing-label">Best Time</span>
                        <span class="timing-value">9-11 AM</span>
                        <span class="timing-metric">Peak activity window</span>
                    </div>
                    <div class="timing-item">
                        <span class="timing-label">Worst Day</span>
                        <span class="timing-value">Saturday</span>
                        <span class="timing-metric">32% lower engagement</span>
                    </div>
                </div>
                <div class="timing-heatmap">
                    <div class="heatmap-header">Weekly Engagement Pattern</div>
                    <div class="heatmap-grid">
                        <!-- Simplified heatmap representation -->
                        <div class="heatmap-day">
                            <span class="day-label">Mon</span>
                            <div class="day-bars">
                                <div class="hour-bar" style="height: 60%;"></div>
                                <div class="hour-bar" style="height: 80%;"></div>
                                <div class="hour-bar" style="height: 40%;"></div>
                            </div>
                        </div>
                        <div class="heatmap-day">
                            <span class="day-label">Tue</span>
                            <div class="day-bars">
                                <div class="hour-bar" style="height: 70%;"></div>
                                <div class="hour-bar" style="height: 100%;"></div>
                                <div class="hour-bar" style="height: 50%;"></div>
                            </div>
                        </div>
                        <div class="heatmap-day">
                            <span class="day-label">Wed</span>
                            <div class="day-bars">
                                <div class="hour-bar" style="height: 65%;"></div>
                                <div class="hour-bar" style="height: 85%;"></div>
                                <div class="hour-bar" style="height: 45%;"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return card;
    }

    /**
     * Create engagement trends card
     */
    createEngagementTrendsCard(data) {
        const card = DOM.create('div', { className: 'analytics-card engagement-trends' });

        card.innerHTML = `
            <div class="card-header">
                <h3>Engagement Trends</h3>
                <div class="card-controls">
                    <select class="trend-period">
                        <option value="7d">Last 7 days</option>
                        <option value="30d">Last 30 days</option>
                        <option value="90d">Last 90 days</option>
                    </select>
                </div>
            </div>
            <div class="card-content">
                <div class="trend-chart-container">
                    <canvas id="engagement-trends-chart" width="400" height="200"></canvas>
                </div>
                <div class="trend-insights">
                    <div class="insight-item">
                        <span class="insight-icon">📈</span>
                        <span class="insight-text">Engagement up 23% this month</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">🎯</span>
                        <span class="insight-text">Video content performing best</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">⏰</span>
                        <span class="insight-text">Morning posts get 2x more engagement</span>
                    </div>
                </div>
            </div>
        `;

        return card;
    }

    /**
     * Render insights panel
     */
    renderInsightsPanel() {
        const insightsSection = DOM.create('div', { className: 'audience-insights-section' });

        insightsSection.innerHTML = `
            <div class="section-header">
                <h2>Audience Insights</h2>
                <p>Deep analysis of your LinkedIn audience and their behavior</p>
            </div>
        `;

        const insightsGrid = DOM.create('div', { className: 'insights-grid' });

        // Audience Quality Insight
        const qualityInsight = this.createAudienceQualityInsight();
        insightsGrid.appendChild(qualityInsight);

        // Growth Patterns Insight
        const growthInsight = this.createGrowthPatternsInsight();
        insightsGrid.appendChild(growthInsight);

        // Engagement Behavior Insight
        const behaviorInsight = this.createEngagementBehaviorInsight();
        insightsGrid.appendChild(behaviorInsight);

        insightsSection.appendChild(insightsGrid);
        this.container.appendChild(insightsSection);
    }

    /**
     * Create audience quality insight
     */
    createAudienceQualityInsight() {
        const insight = DOM.create('div', { className: 'insight-card audience-quality' });

        insight.innerHTML = `
            <div class="insight-header">
                <h3>Audience Quality</h3>
                <div class="insight-score excellent">Excellent</div>
            </div>
            <div class="insight-content">
                <div class="quality-metrics">
                    <div class="metric-item">
                        <span class="metric-label">Decision Makers</span>
                        <div class="metric-bar">
                            <div class="metric-fill" style="width: 78%; background: var(--success-color);"></div>
                        </div>
                        <span class="metric-value">78%</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-label">Industry Relevance</span>
                        <div class="metric-bar">
                            <div class="metric-fill" style="width: 85%; background: var(--success-color);"></div>
                        </div>
                        <span class="metric-value">85%</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-label">Engagement Quality</span>
                        <div class="metric-bar">
                            <div class="metric-fill" style="width: 72%; background: var(--warning-color);"></div>
                        </div>
                        <span class="metric-value">72%</span>
                    </div>
                </div>
                <div class="quality-insights">
                    <div class="insight-item">
                        <span class="insight-icon">🎯</span>
                        <span class="insight-text">High concentration of C-level executives (23%)</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">🏢</span>
                        <span class="insight-text">Strong representation from Fortune 500 companies</span>
                    </div>
                    <div class="insight-item">
                        <span class="insight-icon">💡</span>
                        <span class="insight-text">Focus on thought leadership content for better engagement</span>
                    </div>
                </div>
            </div>
        `;

        return insight;
    }

    /**
     * Create growth patterns insight
     */
    createGrowthPatternsInsight() {
        const insight = DOM.create('div', { className: 'insight-card growth-patterns' });

        insight.innerHTML = `
            <div class="insight-header">
                <h3>Growth Patterns</h3>
                <div class="insight-score positive">+24% Growth</div>
            </div>
            <div class="insight-content">
                <div class="growth-chart-mini">
                    <canvas id="mini-growth-chart" width="200" height="80"></canvas>
                </div>
                <div class="growth-insights">
                    <div class="growth-metric">
                        <span class="metric-label">Best Growth Day</span>
                        <span class="metric-value">Tuesday</span>
                        <span class="metric-detail">+15% above average</span>
                    </div>
                    <div class="growth-metric">
                        <span class="metric-label">Peak Growth Time</span>
                        <span class="metric-value">10-11 AM</span>
                        <span class="metric-detail">Professional hours</span>
                    </div>
                    <div class="growth-metric">
                        <span class="metric-label">Growth Source</span>
                        <span class="metric-value">Content Shares</span>
                        <span class="metric-detail">67% of new connections</span>
                    </div>
                </div>
                <div class="growth-recommendations">
                    <h4>Growth Opportunities:</h4>
                    <ul>
                        <li>Increase posting frequency on Tuesdays</li>
                        <li>Create more shareable content</li>
                        <li>Engage with industry hashtags during peak hours</li>
                    </ul>
                </div>
            </div>
        `;

        return insight;
    }

    /**
     * Create engagement behavior insight
     */
    createEngagementBehaviorInsight() {
        const insight = DOM.create('div', { className: 'insight-card engagement-behavior' });

        insight.innerHTML = `
            <div class="insight-header">
                <h3>Engagement Behavior</h3>
                <div class="insight-score good">Above Average</div>
            </div>
            <div class="insight-content">
                <div class="behavior-patterns">
                    <div class="pattern-item">
                        <div class="pattern-icon">💬</div>
                        <div class="pattern-content">
                            <h4>Comment Engagement</h4>
                            <p>Your audience prefers meaningful discussions over quick likes</p>
                            <div class="pattern-stats">
                                <span class="stat">45% comment rate</span>
                                <span class="stat">vs 12% industry avg</span>
                            </div>
                        </div>
                    </div>
                    <div class="pattern-item">
                        <div class="pattern-icon">🔄</div>
                        <div class="pattern-content">
                            <h4>Share Behavior</h4>
                            <p>High-quality content gets shared frequently within their networks</p>
                            <div class="pattern-stats">
                                <span class="stat">8.2% share rate</span>
                                <span class="stat">2.3x industry avg</span>
                            </div>
                        </div>
                    </div>
                    <div class="pattern-item">
                        <div class="pattern-icon">⏰</div>
                        <div class="pattern-content">
                            <h4>Response Time</h4>
                            <p>Quick to engage with fresh content, slower on older posts</p>
                            <div class="pattern-stats">
                                <span class="stat">2.3 hours avg</span>
                                <span class="stat">First 6 hours critical</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return insight;
    }

    /**
     * Render action center
     */
    renderActionCenter() {
        const actionSection = DOM.create('div', { className: 'audience-action-center' });

        actionSection.innerHTML = `
            <div class="section-header">
                <h2>Audience Action Center</h2>
                <p>Actionable strategies to grow and engage your audience</p>
            </div>
        `;

        const actionsContainer = DOM.create('div', { className: 'actions-container' });

        // Growth Actions
        const growthActions = this.createGrowthActions();
        actionsContainer.appendChild(growthActions);

        // Engagement Actions
        const engagementActions = this.createEngagementActions();
        actionsContainer.appendChild(engagementActions);

        // Optimization Actions
        const optimizationActions = this.createOptimizationActions();
        actionsContainer.appendChild(optimizationActions);

        actionSection.appendChild(actionsContainer);
        this.container.appendChild(actionSection);
    }

    /**
     * Create growth actions panel
     */
    createGrowthActions() {
        const panel = DOM.create('div', { className: 'action-panel growth-actions' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Growth Actions</h3>
                <span class="panel-badge growth">Expand Reach</span>
            </div>
            <div class="panel-content">
                <div class="action-cards">
                    <div class="action-card high-impact">
                        <div class="action-header">
                            <span class="impact-badge">High Impact</span>
                            <span class="effort-badge">Medium Effort</span>
                        </div>
                        <h4>Target Similar Audiences</h4>
                        <p>Connect with professionals in similar roles at complementary companies</p>
                        <div class="action-metrics">
                            <span class="metric">+200-300 quality connections</span>
                        </div>
                        <button class="action-btn primary" onclick="audience.targetSimilarAudiences()">Start Campaign</button>
                    </div>
                    <div class="action-card medium-impact">
                        <div class="action-header">
                            <span class="impact-badge">Medium Impact</span>
                            <span class="effort-badge">Low Effort</span>
                        </div>
                        <h4>Engage with Industry Leaders</h4>
                        <p>Comment meaningfully on posts from industry influencers</p>
                        <div class="action-metrics">
                            <span class="metric">+15-25% visibility</span>
                        </div>
                        <button class="action-btn" onclick="audience.engageWithLeaders()">Find Leaders</button>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create engagement actions panel
     */
    createEngagementActions() {
        const panel = DOM.create('div', { className: 'action-panel engagement-actions' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Engagement Actions</h3>
                <span class="panel-badge engagement">Boost Interaction</span>
            </div>
            <div class="panel-content">
                <div class="engagement-strategies">
                    <div class="strategy-item">
                        <div class="strategy-icon">❓</div>
                        <div class="strategy-content">
                            <h4>Ask Strategic Questions</h4>
                            <p>Your audience loves discussions. End posts with thought-provoking questions.</p>
                            <div class="strategy-example">"What's been your biggest challenge with remote team management?"</div>
                        </div>
                        <button class="strategy-btn" onclick="audience.generateQuestions()">Generate Ideas</button>
                    </div>
                    <div class="strategy-item">
                        <div class="strategy-icon">📊</div>
                        <div class="strategy-content">
                            <h4>Share Industry Data</h4>
                            <p>Data-driven posts get 40% more engagement from your audience.</p>
                            <div class="strategy-example">"According to our latest survey of 500 executives..."</div>
                        </div>
                        <button class="strategy-btn" onclick="audience.findIndustryData()">Find Data</button>
                    </div>
                    <div class="strategy-item">
                        <div class="strategy-icon">🎯</div>
                        <div class="strategy-content">
                            <h4>Create Polls</h4>
                            <p>LinkedIn polls are perfect for your engaged audience.</p>
                            <div class="strategy-example">Quick decision-making polls get high participation</div>
                        </div>
                        <button class="strategy-btn" onclick="audience.createPoll()">Create Poll</button>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create optimization actions panel
     */
    createOptimizationActions() {
        const panel = DOM.create('div', { className: 'action-panel optimization-actions' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Optimization Actions</h3>
                <span class="panel-badge optimization">Improve Performance</span>
            </div>
            <div class="panel-content">
                <div class="optimization-checklist">
                    <div class="checklist-item completed">
                        <span class="checklist-icon">✅</span>
                        <div class="checklist-content">
                            <h4>Profile Optimization</h4>
                            <p>Your profile is well-optimized for your target audience</p>
                        </div>
                        <span class="checklist-score">95%</span>
                    </div>
                    <div class="checklist-item pending">
                        <span class="checklist-icon">⏳</span>
                        <div class="checklist-content">
                            <h4>Posting Schedule</h4>
                            <p>Optimize posting times based on audience activity patterns</p>
                        </div>
                        <button class="checklist-btn" onclick="audience.optimizeSchedule()">Optimize</button>
                    </div>
                    <div class="checklist-item pending">
                        <span class="checklist-icon">⏳</span>
                        <div class="checklist-content">
                            <h4>Content Mix</h4>
                            <p>Balance content types based on audience preferences</p>
                        </div>
                        <button class="checklist-btn" onclick="audience.optimizeContentMix()">Analyze</button>
                    </div>
                </div>
                <div class="optimization-summary">
                    <div class="summary-metric">
                        <span class="metric-label">Optimization Score</span>
                        <span class="metric-value">78/100</span>
                    </div>
                    <div class="summary-actions">
                        <button class="btn btn-primary" onclick="audience.runFullOptimization()">Run Full Optimization</button>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }
}

// Create global instance
const audience = new Audience();

// Make available globally
window.Audience = Audience;
window.audience = audience;

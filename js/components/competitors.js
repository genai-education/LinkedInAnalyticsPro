/**
 * LinkedIn Analytics Pro - Competitors Component
 * Competitor analysis and benchmarking features
 */

class Competitors {
    constructor() {
        this.container = null;
        this.data = null;
        this.competitors = [];
    }

    /**
     * Render competitors analysis with god-level UI/UX
     */
    render(data) {
        this.data = data;
        this.container = DOM.get('competitors-content');

        if (!this.container) {
            console.error('Competitors container not found');
            return;
        }

        // Clear existing content
        this.container.innerHTML = '';

        // Initialize with demo competitors data
        this.initializeDemoCompetitors();

        // Render with professional UI/UX matching Dashboard design
        this.renderHeader();
        this.renderCompetitorIntelligence();
        this.renderTrackedCompetitors();
        this.renderPerformanceOverview();
        this.renderAnalyticsTools();
    }

    /**
     * Initialize demo competitors data
     */
    initializeDemoCompetitors() {
        this.competitors = [
            {
                id: 'comp1',
                name: 'Sarah Johnson',
                title: 'Senior Software Engineer at Microsoft',
                profileUrl: 'https://linkedin.com/in/sarah-johnson-tech',
                industry: 'Technology',
                connections: 2500,
                posts: 45,
                engagement: 8.5,
                followers: 3200,
                isTracked: true,
                addedDate: new Date('2024-01-15'),
                metrics: {
                    postsPerWeek: 3,
                    avgLikes: 120,
                    avgComments: 15,
                    avgShares: 8,
                    topHashtags: ['#AI', '#Technology', '#Innovation'],
                    contentTypes: { text: 60, image: 30, video: 10 }
                }
            },
            {
                id: 'comp2',
                name: 'Michael Chen',
                title: 'Product Manager at Google',
                profileUrl: 'https://linkedin.com/in/michael-chen-pm',
                industry: 'Technology',
                connections: 1800,
                posts: 32,
                engagement: 12.3,
                followers: 2800,
                isTracked: true,
                addedDate: new Date('2024-02-01'),
                metrics: {
                    postsPerWeek: 2,
                    avgLikes: 180,
                    avgComments: 25,
                    avgShares: 12,
                    topHashtags: ['#ProductManagement', '#Strategy', '#Growth'],
                    contentTypes: { text: 40, image: 45, video: 15 }
                }
            },
            {
                id: 'comp3',
                name: 'Emily Rodriguez',
                title: 'UX Designer at Apple',
                profileUrl: 'https://linkedin.com/in/emily-rodriguez-ux',
                industry: 'Design',
                connections: 1200,
                posts: 28,
                engagement: 15.7,
                followers: 1900,
                isTracked: true,
                addedDate: new Date('2024-02-15'),
                metrics: {
                    postsPerWeek: 2,
                    avgLikes: 95,
                    avgComments: 18,
                    avgShares: 6,
                    topHashtags: ['#UXDesign', '#Design', '#UserExperience'],
                    contentTypes: { text: 30, image: 60, video: 10 }
                }
            }
        ];
    }

    /**
     * Render competitors interface
     */
    renderCompetitorsInterface() {
        // Header with controls
        const header = DOM.create('div', { className: 'competitors-header' });
        header.innerHTML = `
            <div class="header-content">
                <h1>Competitor Analysis</h1>
                <p>Track and analyze your competitors' LinkedIn performance</p>
            </div>
            <div class="header-controls">
                <button class="btn btn-primary" id="add-competitor">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                    </svg>
                    Add Competitor
                </button>
                <button class="btn btn-secondary" id="export-analysis">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                    </svg>
                    Export Analysis
                </button>
            </div>
        `;
        this.container.appendChild(header);

        // Add event listeners
        DOM.on(DOM.get('add-competitor'), 'click', () => this.showAddCompetitorModal());
        DOM.on(DOM.get('export-analysis'), 'click', () => this.exportCompetitorAnalysis());

        // Overview metrics
        this.renderOverviewMetrics();

        // Competitors list
        this.renderCompetitorsList();

        // Comparative analysis
        this.renderComparativeAnalysis();

        // Industry benchmarks
        this.renderIndustryBenchmarks();
    }

    /**
     * Render overview metrics
     */
    renderOverviewMetrics() {
        const metricsSection = DOM.create('div', { className: 'overview-metrics' });

        const overviewData = this.calculateOverviewMetrics();

        metricsSection.innerHTML = `
            <div class="metrics-row">
                <div class="metric-card">
                    <div class="metric-header">
                        <h3>Competitors Tracked</h3>
                        <div class="metric-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M16 4c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4M16 14c4.4 0 8 1.8 8 4v2H8v-2c0-2.2 3.6-4 8-4"/>
                            </svg>
                        </div>
                    </div>
                    <div class="metric-value">${overviewData.totalCompetitors}</div>
                    <div class="metric-change positive">
                        <span>Active tracking</span>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <h3>Avg Engagement Rate</h3>
                        <div class="metric-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
                            </svg>
                        </div>
                    </div>
                    <div class="metric-value">${overviewData.avgEngagement}%</div>
                    <div class="metric-change ${overviewData.engagementTrend}">
                        <span>${overviewData.engagementChange}</span>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <h3>Your Position</h3>
                        <div class="metric-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M5,16L3,14L5,12L6.4,13.4L4.8,15L6.4,16.6L5,18L1,14L5,10L6.4,11.4L4.8,13L6.4,14.6L5,16M19,10L23,14L19,18L17.6,16.6L19.2,15L17.6,13.4L19,12L21,14L19,16L17.6,14.6L19.2,13L17.6,11.4L19,10M11,17H13V15H11V17M11,13H13V11H11V13M11,9H13V7H11V9Z"/>
                            </svg>
                        </div>
                    </div>
                    <div class="metric-value">#${overviewData.yourRank}</div>
                    <div class="metric-change ${overviewData.rankTrend}">
                        <span>${overviewData.rankChange}</span>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <h3>Market Share</h3>
                        <div class="metric-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M11,2V22C5.9,21.5 2,17.2 2,12C2,6.8 5.9,2.5 11,2M13,2V11H22C22,6.8 18.1,2.5 13,2M13,13V22C18.1,21.5 22,17.2 22,12H13Z"/>
                            </svg>
                        </div>
                    </div>
                    <div class="metric-value">${overviewData.marketShare}%</div>
                    <div class="metric-change neutral">
                        <span>Of tracked network</span>
                    </div>
                </div>
            </div>
        `;

        this.container.appendChild(metricsSection);
    }

    /**
     * Render competitors list
     */
    renderCompetitorsList() {
        const listSection = DOM.create('div', { className: 'competitors-list-section' });

        listSection.innerHTML = `
            <div class="section-header">
                <h3>Tracked Competitors</h3>
                <div class="list-controls">
                    <select id="sort-competitors" class="form-select">
                        <option value="engagement">Sort by Engagement</option>
                        <option value="followers">Sort by Followers</option>
                        <option value="posts">Sort by Posts</option>
                        <option value="name">Sort by Name</option>
                    </select>
                    <div class="view-toggle">
                        <button class="view-btn active" data-view="grid">Grid</button>
                        <button class="view-btn" data-view="list">List</button>
                    </div>
                </div>
            </div>
        `;

        const competitorsList = DOM.create('div', { className: 'competitors-grid' });

        this.competitors.forEach(competitor => {
            const competitorCard = this.createCompetitorCard(competitor);
            competitorsList.appendChild(competitorCard);
        });

        listSection.appendChild(competitorsList);
        this.container.appendChild(listSection);

        // Add event listeners
        DOM.on(DOM.get('sort-competitors'), 'change', (e) => this.sortCompetitors(e.target.value));

        const viewButtons = listSection.querySelectorAll('.view-btn');
        viewButtons.forEach(btn => {
            DOM.on(btn, 'click', (e) => {
                viewButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.toggleView(e.target.dataset.view);
            });
        });
    }

    /**
     * Create competitor card
     */
    createCompetitorCard(competitor) {
        const card = DOM.create('div', { className: 'competitor-card' });

        const performanceClass = competitor.engagement > 10 ? 'high' :
                                competitor.engagement > 5 ? 'medium' : 'low';

        card.innerHTML = `
            <div class="competitor-header">
                <div class="competitor-avatar">
                    <div class="avatar-placeholder">
                        ${competitor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div class="status-indicator ${competitor.isTracked ? 'active' : 'inactive'}"></div>
                </div>
                <div class="competitor-info">
                    <h4 class="competitor-name">${competitor.name}</h4>
                    <p class="competitor-title">${competitor.title}</p>
                    <span class="competitor-industry">${competitor.industry}</span>
                </div>
                <div class="competitor-actions">
                    <button class="action-btn" onclick="window.competitors.viewCompetitor('${competitor.id}')">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/>
                        </svg>
                    </button>
                    <button class="action-btn" onclick="window.competitors.removeCompetitor('${competitor.id}')">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
                        </svg>
                    </button>
                </div>
            </div>

            <div class="competitor-metrics">
                <div class="metric-row">
                    <div class="metric-item">
                        <span class="metric-label">Connections</span>
                        <span class="metric-value">${this.formatNumber(competitor.connections)}</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-label">Followers</span>
                        <span class="metric-value">${this.formatNumber(competitor.followers)}</span>
                    </div>
                </div>
                <div class="metric-row">
                    <div class="metric-item">
                        <span class="metric-label">Posts (30d)</span>
                        <span class="metric-value">${competitor.posts}</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-label">Engagement</span>
                        <span class="metric-value ${performanceClass}">${competitor.engagement}%</span>
                    </div>
                </div>
            </div>

            <div class="competitor-insights">
                <div class="insight-item">
                    <span class="insight-label">Posts/Week:</span>
                    <span class="insight-value">${competitor.metrics.postsPerWeek}</span>
                </div>
                <div class="insight-item">
                    <span class="insight-label">Avg Likes:</span>
                    <span class="insight-value">${competitor.metrics.avgLikes}</span>
                </div>
                <div class="insight-item">
                    <span class="insight-label">Top Hashtag:</span>
                    <span class="insight-value">${competitor.metrics.topHashtags[0]}</span>
                </div>
            </div>

            <div class="competitor-footer">
                <span class="tracking-since">Tracking since ${competitor.addedDate.toLocaleDateString()}</span>
                <button class="btn btn-sm btn-outline" onclick="window.competitors.analyzeCompetitor('${competitor.id}')">
                    Analyze
                </button>
            </div>
        `;

        return card;
    }

    /**
     * Render placeholder content
     */
    renderPlaceholder() {
        const placeholder = DOM.create('div', { className: 'empty-state' });
        placeholder.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z"/>
            </svg>
            <h3>Competitor Analysis</h3>
            <p>Track and analyze your competitors' LinkedIn performance with comprehensive insights.</p>
            <p><strong>Available Features:</strong></p>
            <ul style="text-align: left; display: inline-block; margin-top: 1rem;">
                <li>Add competitors by LinkedIn profile URL</li>
                <li>Track posting frequency and engagement rates</li>
                <li>Compare performance metrics side-by-side</li>
                <li>Identify content gaps and opportunities</li>
                <li>Benchmark against industry leaders</li>
                <li>Monitor competitive positioning</li>
            </ul>
        `;

        this.container.appendChild(placeholder);
    }

    /**
     * Render comparative analysis
     */
    renderComparativeAnalysis() {
        const analysisSection = DOM.create('div', { className: 'comparative-analysis-section' });

        analysisSection.innerHTML = `
            <div class="section-header">
                <h3>Comparative Analysis</h3>
                <p>Side-by-side performance comparison</p>
            </div>
        `;

        const comparisonChart = DOM.create('div', { className: 'comparison-chart' });
        comparisonChart.innerHTML = `
            <div class="chart-container">
                <div class="chart-header">
                    <h4>Engagement Rate Comparison</h4>
                    <div class="chart-controls">
                        <select id="comparison-metric" class="form-select">
                            <option value="engagement">Engagement Rate</option>
                            <option value="posts">Posts per Week</option>
                            <option value="followers">Follower Growth</option>
                        </select>
                    </div>
                </div>
                <div class="chart-canvas">
                    <canvas id="competitors-comparison-chart"></canvas>
                </div>
            </div>
        `;

        analysisSection.appendChild(comparisonChart);

        // Performance table
        const performanceTable = this.createPerformanceTable();
        analysisSection.appendChild(performanceTable);

        this.container.appendChild(analysisSection);

        // Render the comparison chart
        this.renderComparisonChart();
    }

    /**
     * Render industry benchmarks
     */
    renderIndustryBenchmarks() {
        const benchmarksSection = DOM.create('div', { className: 'industry-benchmarks-section' });

        const benchmarkData = this.calculateIndustryBenchmarks();

        benchmarksSection.innerHTML = `
            <div class="section-header">
                <h3>Industry Benchmarks</h3>
                <p>How you compare to industry standards</p>
            </div>
            <div class="benchmarks-grid">
                <div class="benchmark-card">
                    <div class="benchmark-header">
                        <h4>Posting Frequency</h4>
                        <div class="benchmark-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/>
                            </svg>
                        </div>
                    </div>
                    <div class="benchmark-content">
                        <div class="benchmark-comparison">
                            <div class="your-score">
                                <span class="score-label">Your Average</span>
                                <span class="score-value">${benchmarkData.yourPostFreq}/week</span>
                            </div>
                            <div class="industry-score">
                                <span class="score-label">Industry Average</span>
                                <span class="score-value">${benchmarkData.industryPostFreq}/week</span>
                            </div>
                        </div>
                        <div class="benchmark-bar">
                            <div class="benchmark-fill" style="width: ${benchmarkData.postFreqPercentile}%"></div>
                        </div>
                        <p class="benchmark-insight">${benchmarkData.postFreqInsight}</p>
                    </div>
                </div>

                <div class="benchmark-card">
                    <div class="benchmark-header">
                        <h4>Engagement Rate</h4>
                        <div class="benchmark-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
                            </svg>
                        </div>
                    </div>
                    <div class="benchmark-content">
                        <div class="benchmark-comparison">
                            <div class="your-score">
                                <span class="score-label">Your Average</span>
                                <span class="score-value">${benchmarkData.yourEngagement}%</span>
                            </div>
                            <div class="industry-score">
                                <span class="score-label">Industry Average</span>
                                <span class="score-value">${benchmarkData.industryEngagement}%</span>
                            </div>
                        </div>
                        <div class="benchmark-bar">
                            <div class="benchmark-fill" style="width: ${benchmarkData.engagementPercentile}%"></div>
                        </div>
                        <p class="benchmark-insight">${benchmarkData.engagementInsight}</p>
                    </div>
                </div>

                <div class="benchmark-card">
                    <div class="benchmark-header">
                        <h4>Network Growth</h4>
                        <div class="benchmark-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z"/>
                            </svg>
                        </div>
                    </div>
                    <div class="benchmark-content">
                        <div class="benchmark-comparison">
                            <div class="your-score">
                                <span class="score-label">Your Growth</span>
                                <span class="score-value">${benchmarkData.yourGrowth}%</span>
                            </div>
                            <div class="industry-score">
                                <span class="score-label">Industry Average</span>
                                <span class="score-value">${benchmarkData.industryGrowth}%</span>
                            </div>
                        </div>
                        <div class="benchmark-bar">
                            <div class="benchmark-fill" style="width: ${benchmarkData.growthPercentile}%"></div>
                        </div>
                        <p class="benchmark-insight">${benchmarkData.growthInsight}</p>
                    </div>
                </div>
            </div>
        `;

        this.container.appendChild(benchmarksSection);
    }

    /**
     * Helper methods
     */
    calculateOverviewMetrics() {
        const totalCompetitors = this.competitors.length;
        const avgEngagement = (this.competitors.reduce((sum, comp) => sum + comp.engagement, 0) / totalCompetitors).toFixed(1);

        // Simulate your performance data
        const yourEngagement = 6.8; // Example value
        const competitorEngagements = this.competitors.map(c => c.engagement).sort((a, b) => b - a);
        const yourRank = competitorEngagements.filter(e => e > yourEngagement).length + 1;

        const totalConnections = this.competitors.reduce((sum, comp) => sum + comp.connections, 0) + 1500; // Add your connections
        const yourMarketShare = Math.round((1500 / totalConnections) * 100);

        return {
            totalCompetitors,
            avgEngagement,
            engagementTrend: avgEngagement > 8 ? 'positive' : 'neutral',
            engagementChange: avgEngagement > 8 ? '+2.3% vs last month' : 'Stable',
            yourRank,
            rankTrend: yourRank <= 2 ? 'positive' : 'neutral',
            rankChange: yourRank <= 2 ? 'Top performer' : 'Room for improvement',
            marketShare: yourMarketShare
        };
    }

    createPerformanceTable() {
        const table = DOM.create('div', { className: 'performance-table' });

        // Add yourself to the comparison
        const allProfiles = [
            {
                name: 'You',
                engagement: 6.8,
                posts: 12,
                followers: 1500,
                postsPerWeek: 1.5,
                isYou: true
            },
            ...this.competitors.map(comp => ({
                name: comp.name,
                engagement: comp.engagement,
                posts: comp.posts,
                followers: comp.followers,
                postsPerWeek: comp.metrics.postsPerWeek,
                isYou: false
            }))
        ].sort((a, b) => b.engagement - a.engagement);

        table.innerHTML = `
            <div class="table-header">
                <h4>Performance Leaderboard</h4>
            </div>
            <div class="table-content">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Name</th>
                            <th>Engagement Rate</th>
                            <th>Posts (30d)</th>
                            <th>Followers</th>
                            <th>Posts/Week</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${allProfiles.map((profile, index) => `
                            <tr class="${profile.isYou ? 'your-row' : ''}">
                                <td class="rank-cell">
                                    <span class="rank-number">#${index + 1}</span>
                                    ${index === 0 ? '<span class="crown">👑</span>' : ''}
                                </td>
                                <td class="name-cell">
                                    <span class="profile-name">${profile.name}</span>
                                    ${profile.isYou ? '<span class="you-badge">You</span>' : ''}
                                </td>
                                <td class="engagement-cell">
                                    <span class="engagement-value ${profile.engagement > 10 ? 'high' : profile.engagement > 5 ? 'medium' : 'low'}">
                                        ${profile.engagement}%
                                    </span>
                                </td>
                                <td>${profile.posts}</td>
                                <td>${this.formatNumber(profile.followers)}</td>
                                <td>${profile.postsPerWeek}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;

        return table;
    }

    formatNumber(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    }

    calculateIndustryBenchmarks() {
        // Simulate industry benchmark data
        return {
            yourPostFreq: 1.5,
            industryPostFreq: 2.3,
            postFreqPercentile: 65,
            postFreqInsight: 'You post less frequently than industry average. Consider increasing to 2-3 posts per week.',

            yourEngagement: 6.8,
            industryEngagement: 8.2,
            engagementPercentile: 75,
            engagementInsight: 'Your engagement rate is good but below industry leaders. Focus on more interactive content.',

            yourGrowth: 12,
            industryGrowth: 15,
            growthPercentile: 70,
            growthInsight: 'Solid growth rate. Consider expanding your network more aggressively to match top performers.'
        };
    }

    renderComparisonChart() {
        const chartData = {
            labels: ['You', ...this.competitors.map(c => c.name.split(' ')[0])],
            datasets: [{
                label: 'Engagement Rate (%)',
                data: [6.8, ...this.competitors.map(c => c.engagement)],
                backgroundColor: [
                    '#007acc', // Your color
                    '#28a745',
                    '#ffc107',
                    '#dc3545'
                ],
                borderWidth: 2
            }]
        };

        // Render the chart using chartRenderer
        if (typeof chartRenderer !== 'undefined' && chartRenderer.renderBarChart) {
            try {
                chartRenderer.renderBarChart('competitors-comparison-chart', chartData);
                console.log('Comparison chart rendered successfully');
            } catch (error) {
                console.error('Failed to render comparison chart:', error);
            }
        } else {
            console.warn('ChartRenderer not available for comparison chart');
        }
    }

    // Action methods
    showAddCompetitorModal() {
        console.log('Opening add competitor modal...');

        // Create modal HTML
        const modalHTML = `
            <div id="add-competitor-modal" class="modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Add Competitor</h2>
                        <button class="modal-close" onclick="competitors.hideAddCompetitorModal()">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="add-competitor-form">
                            <div class="form-group">
                                <label for="competitor-name">Name *</label>
                                <input type="text" id="competitor-name" required placeholder="e.g., John Smith">
                            </div>
                            <div class="form-group">
                                <label for="competitor-title">Title *</label>
                                <input type="text" id="competitor-title" required placeholder="e.g., Senior Software Engineer">
                            </div>
                            <div class="form-group">
                                <label for="competitor-company">Company *</label>
                                <input type="text" id="competitor-company" required placeholder="e.g., Microsoft">
                            </div>
                            <div class="form-group">
                                <label for="competitor-url">LinkedIn Profile URL</label>
                                <input type="url" id="competitor-url" placeholder="https://linkedin.com/in/username">
                            </div>
                            <div class="form-group">
                                <label for="competitor-industry">Industry</label>
                                <select id="competitor-industry">
                                    <option value="Technology">Technology</option>
                                    <option value="Finance">Finance</option>
                                    <option value="Healthcare">Healthcare</option>
                                    <option value="Education">Education</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Design">Design</option>
                                    <option value="Sales">Sales</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div class="form-actions">
                                <button type="button" class="btn btn-secondary" onclick="competitors.hideAddCompetitorModal()">Cancel</button>
                                <button type="submit" class="btn btn-primary">Add Competitor</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Add form submission handler
        const form = document.getElementById('add-competitor-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addCompetitor();
        });

        // Show modal
        const modal = document.getElementById('add-competitor-modal');
        modal.style.display = 'flex';
    }

    hideAddCompetitorModal() {
        const modal = document.getElementById('add-competitor-modal');
        if (modal) {
            modal.remove();
        }
    }

    addCompetitor() {
        const name = document.getElementById('competitor-name').value;
        const title = document.getElementById('competitor-title').value;
        const company = document.getElementById('competitor-company').value;
        const url = document.getElementById('competitor-url').value;
        const industry = document.getElementById('competitor-industry').value;

        // Generate realistic demo metrics
        const newCompetitor = {
            id: 'comp' + (this.competitors.length + 1),
            name: name,
            title: `${title} at ${company}`,
            profileUrl: url || `https://linkedin.com/in/${name.toLowerCase().replace(' ', '-')}`,
            industry: industry,
            connections: Math.floor(Math.random() * 3000) + 500,
            posts: Math.floor(Math.random() * 50) + 10,
            engagement: (Math.random() * 15 + 5).toFixed(1),
            followers: Math.floor(Math.random() * 4000) + 800,
            isTracked: true,
            addedDate: new Date(),
            metrics: {
                postsPerWeek: Math.floor(Math.random() * 5) + 1,
                avgLikes: Math.floor(Math.random() * 200) + 50,
                avgComments: Math.floor(Math.random() * 30) + 5,
                avgShares: Math.floor(Math.random() * 15) + 2,
                topHashtags: ['#' + industry, '#Professional', '#Growth'],
                contentTypes: {
                    text: Math.floor(Math.random() * 40) + 40,
                    image: Math.floor(Math.random() * 40) + 20,
                    video: Math.floor(Math.random() * 20) + 5
                }
            }
        };

        // Add to competitors list
        this.competitors.push(newCompetitor);

        // Re-render the entire competitors tab
        this.render(this.data);

        // Hide modal
        this.hideAddCompetitorModal();

        // Show success message
        console.log('Competitor added successfully:', newCompetitor.name);
    }

    exportCompetitorAnalysis() {
        try {
            const analysisData = {
                summary: 'LinkedIn Competitor Analysis Report',
                generatedAt: new Date().toISOString(),
                competitors: this.competitors,
                overview: this.calculateOverviewMetrics(),
                benchmarks: this.calculateIndustryBenchmarks(),
                recommendations: [
                    'Increase posting frequency to match industry average',
                    'Focus on more engaging content formats',
                    'Monitor competitor hashtag strategies',
                    'Analyze competitor posting times for optimization'
                ]
            };

            const jsonContent = JSON.stringify(analysisData, null, 2);
            const blob = new Blob([jsonContent], { type: 'application/json' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = `competitor-analysis-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            console.log('Competitor analysis exported successfully!');
        } catch (error) {
            console.error('Failed to export competitor analysis:', error);
        }
    }

    viewCompetitor(competitorId) {
        const competitor = this.competitors.find(c => c.id === competitorId);
        if (competitor) {
            console.log('Viewing detailed analysis for:', competitor.name);
            // Implementation would show detailed competitor view
        }
    }

    removeCompetitor(competitorId) {
        const index = this.competitors.findIndex(c => c.id === competitorId);
        if (index > -1) {
            this.competitors.splice(index, 1);
            console.log('Competitor removed. Re-rendering list...');
            // Re-render the competitors list
            this.render(this.data);
        }
    }

    analyzeCompetitor(competitorId) {
        const competitor = this.competitors.find(c => c.id === competitorId);
        if (competitor) {
            console.log('Running detailed analysis for:', competitor.name);
            // Implementation would run comprehensive analysis
        }
    }

    sortCompetitors(sortBy) {
        console.log('Sorting competitors by:', sortBy);

        const sortFunctions = {
            engagement: (a, b) => b.engagement - a.engagement,
            followers: (a, b) => b.followers - a.followers,
            posts: (a, b) => b.posts - a.posts,
            name: (a, b) => a.name.localeCompare(b.name)
        };

        if (sortFunctions[sortBy]) {
            this.competitors.sort(sortFunctions[sortBy]);
            // Re-render the competitors list
            const competitorsList = this.container.querySelector('.competitors-grid');
            if (competitorsList) {
                competitorsList.innerHTML = '';
                this.competitors.forEach(competitor => {
                    const competitorCard = this.createCompetitorCard(competitor);
                    competitorsList.appendChild(competitorCard);
                });
            }
        }
    }

    toggleView(viewType) {
        const competitorsList = this.container.querySelector('.competitors-grid');
        if (competitorsList) {
            competitorsList.className = viewType === 'list' ? 'competitors-list' : 'competitors-grid';
        }
    }

    /**
     * Render header section matching Dashboard design
     */
    renderHeader() {
        const header = DOM.create('div', { className: 'competitors-header' });
        header.innerHTML = `
            <div class="competitors-title">
                <div>
                    <h1>Competitor Analysis</h1>
                    <p>Track and analyze your competitors' LinkedIn performance</p>
                </div>
            </div>
            <div class="competitors-controls">
                <div class="time-period-selector">
                    <button class="chart-control active">30 Days</button>
                    <button class="chart-control">90 Days</button>
                    <button class="chart-control">1 Year</button>
                </div>
                <div class="last-updated">
                    Last updated: Just now
                </div>
            </div>
        `;

        this.container.appendChild(header);
    }

    /**
     * Render competitor intelligence section
     */
    renderCompetitorIntelligence() {
        const intelligence = DOM.create('div', { className: 'competitor-intelligence' });
        intelligence.innerHTML = `
            <div class="intelligence-header">
                <svg class="intelligence-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z"/>
                </svg>
                <h2>Competitor Intelligence</h2>
            </div>
            <div class="intelligence-metrics">
                <div class="intelligence-metric">
                    <span class="metric-value">3</span>
                    <span class="metric-label">Tracked</span>
                </div>
                <div class="intelligence-metric">
                    <span class="metric-value">12.2%</span>
                    <span class="metric-label">Avg Engagement</span>
                </div>
                <div class="intelligence-metric">
                    <span class="metric-value">#4</span>
                    <span class="metric-label">Your Rank</span>
                </div>
                <div class="intelligence-metric">
                    <span class="metric-value">21%</span>
                    <span class="metric-label">Growth Rate</span>
                </div>
            </div>
        `;

        this.container.appendChild(intelligence);
    }

    /**
     * Render performance overview section
     */
    renderPerformanceOverview() {
        const overview = DOM.create('div', { className: 'performance-overview' });
        overview.innerHTML = `
            <div class="performance-header">
                <h3>Performance Overview</h3>
                <div class="performance-controls">
                    <select class="metric-selector">
                        <option value="engagement">Engagement Rate</option>
                        <option value="posts">Posts per Week</option>
                        <option value="followers">Follower Growth</option>
                    </select>
                </div>
            </div>
            <div class="performance-metrics">
                <div class="performance-metric-card">
                    <span class="metric-value">6.8%</span>
                    <span class="metric-label">Your Rate</span>
                    <span class="metric-change">+2.1% vs last month</span>
                </div>
                <div class="performance-metric-card">
                    <span class="metric-value">8.5%</span>
                    <span class="metric-label">Top Competitor</span>
                    <span class="metric-change">Sarah Johnson</span>
                </div>
                <div class="performance-metric-card">
                    <span class="metric-value">1.7%</span>
                    <span class="metric-label">Industry Avg</span>
                    <span class="metric-change">Based on 1000+ profiles</span>
                </div>
                <div class="performance-metric-card">
                    <span class="metric-value">4th</span>
                    <span class="metric-label">Your Position</span>
                    <span class="metric-change">Out of tracked competitors</span>
                </div>
            </div>
        `;

        this.container.appendChild(overview);
    }

    /**
     * Render tracked competitors section
     */
    renderTrackedCompetitors() {
        const tracked = DOM.create('div', { className: 'tracked-competitors' });
        tracked.innerHTML = `
            <div class="tracked-header">
                <h3>Tracked Competitors</h3>
                <div class="tracked-controls">
                    <button class="btn btn-primary" onclick="competitors.showAddCompetitorModal()">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                            <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                        </svg>
                        Add Competitor
                    </button>
                </div>
            </div>
            <div class="competitors-grid">
                ${this.renderCompetitorCards()}
            </div>
        `;

        this.container.appendChild(tracked);
    }

    /**
     * Render individual competitor cards
     */
    renderCompetitorCards() {
        return this.competitors.map(competitor => `
            <div class="competitor-card" data-id="${competitor.id}">
                <div class="competitor-header">
                    <div class="competitor-avatar">
                        ${competitor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div class="competitor-info">
                        <h4>${competitor.name}</h4>
                        <p>${competitor.title}</p>
                    </div>
                </div>
                <div class="competitor-metrics">
                    <div class="competitor-metric">
                        <span class="value">${competitor.connections}</span>
                        <span class="label">Connections</span>
                    </div>
                    <div class="competitor-metric">
                        <span class="value">${competitor.engagement}%</span>
                        <span class="label">Engagement</span>
                    </div>
                    <div class="competitor-metric">
                        <span class="value">${competitor.posts}</span>
                        <span class="label">Posts</span>
                    </div>
                    <div class="competitor-metric">
                        <span class="value">${competitor.followers}</span>
                        <span class="label">Followers</span>
                    </div>
                </div>
                <div class="competitor-actions">
                    <button class="btn btn-sm btn-outline" onclick="competitors.analyzeCompetitor('${competitor.id}')">
                        Analyze
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="competitors.removeCompetitor('${competitor.id}')">
                        Remove
                    </button>
                </div>
            </div>
        `).join('');
    }

    /**
     * Render analytics tools section
     */
    renderAnalyticsTools() {
        const analytics = DOM.create('div', { className: 'analytics-tools' });
        analytics.innerHTML = `
            <div class="analytics-header">
                <h3>Analytics & Tools</h3>
            </div>
            <div class="analytics-grid">
                <div class="analytics-panel">
                    <h4>Market Benchmarks</h4>
                    <p>Compare your performance against industry standards and market leaders.</p>
                    <button class="btn btn-primary">View Benchmarks</button>
                </div>
                <div class="analytics-panel">
                    <h4>Engagement Trends</h4>
                    <p>Track engagement patterns and identify optimal posting strategies.</p>
                    <button class="btn btn-primary">View Trends</button>
                </div>
                <div class="analytics-panel">
                    <h4>Growth Comparison</h4>
                    <p>Monitor follower and connection growth rates across competitors.</p>
                    <button class="btn btn-primary">Compare Growth</button>
                </div>
                <div class="analytics-panel">
                    <h4>Competitive Insights</h4>
                    <p>Get AI-powered recommendations based on competitor analysis.</p>
                    <button class="btn btn-primary">Get Insights</button>
                </div>
            </div>
        `;

        this.container.appendChild(analytics);
    }

    /**
     * Legacy method - keeping for compatibility
     */
    renderHeroSection() {
        const heroSection = DOM.create('div', { className: 'competitors-hero' });
        heroSection.innerHTML = `
            <div class="hero-background">
                <div class="hero-gradient"></div>
                <div class="hero-pattern"></div>
            </div>
            <div class="hero-content">
                <div class="hero-header">
                    <div class="hero-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z"/>
                        </svg>
                    </div>
                    <div class="hero-text">
                        <h1 class="hero-title">Competitor Intelligence</h1>
                        <p class="hero-subtitle">Track and analyze your competitors' LinkedIn performance with AI-powered insights</p>
                    </div>
                </div>
                <div class="hero-stats">
                    <div class="stat-card">
                        <div class="stat-value" data-animate="3">${this.competitors.length}</div>
                        <div class="stat-label">Competitors Tracked</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value" data-animate="12.2">12.2%</div>
                        <div class="stat-label">Avg Engagement Rate</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value" data-animate="4">#4</div>
                        <div class="stat-label">Your Position</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value" data-animate="21">21%</div>
                        <div class="stat-label">Market Share</div>
                    </div>
                </div>
            </div>
        `;
        this.container.appendChild(heroSection);

        // Animate stats on load
        setTimeout(() => this.animateStats(), 500);
    }

    /**
     * Render comprehensive metrics overview
     */
    renderMetricsOverview() {
        const metricsSection = DOM.create('div', { className: 'metrics-overview' });
        metricsSection.innerHTML = `
            <div class="metrics-header">
                <h2>Performance Overview</h2>
                <div class="metrics-controls">
                    <select class="metric-selector">
                        <option value="engagement">Engagement Rate</option>
                        <option value="posts">Posts per Week</option>
                        <option value="followers">Follower Growth</option>
                        <option value="reach">Content Reach</option>
                    </select>
                    <div class="time-range-selector">
                        <button class="time-btn active" data-range="7d">7D</button>
                        <button class="time-btn" data-range="30d">30D</button>
                        <button class="time-btn" data-range="90d">90D</button>
                        <button class="time-btn" data-range="1y">1Y</button>
                    </div>
                </div>
            </div>
            <div class="metrics-grid">
                <div class="metric-card primary">
                    <div class="metric-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M11,16.5L6.5,12L7.91,10.59L11,13.67L16.59,8.09L18,9.5L11,16.5Z"/>
                        </svg>
                    </div>
                    <div class="metric-content">
                        <div class="metric-value">6.8%</div>
                        <div class="metric-label">Your Engagement</div>
                        <div class="metric-change positive">+0.3%</div>
                    </div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z"/>
                        </svg>
                    </div>
                    <div class="metric-content">
                        <div class="metric-value">8.5%</div>
                        <div class="metric-label">Top Competitor</div>
                        <div class="metric-change negative">-0.1%</div>
                    </div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2C13.1,2 14,2.9 14,4C14,5.1 13.1,6 12,6C10.9,6 10,5.1 10,4C10,2.9 10.9,2 12,2M21,9V7L15,1H5C3.89,1 3,1.89 3,3V21A2,2 0 0,0 5,23H19A2,2 0 0,0 21,21V9M19,9H14V4H19V9Z"/>
                        </svg>
                    </div>
                    <div class="metric-content">
                        <div class="metric-value">1.7%</div>
                        <div class="metric-label">Gap to Close</div>
                        <div class="metric-change neutral">Target</div>
                    </div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z"/>
                        </svg>
                    </div>
                    <div class="metric-content">
                        <div class="metric-value">4th</div>
                        <div class="metric-label">Market Position</div>
                        <div class="metric-change positive">↑1</div>
                    </div>
                </div>
            </div>
        `;
        this.container.appendChild(metricsSection);

        // Add event listeners for metric controls
        const metricSelector = metricsSection.querySelector('.metric-selector');
        if (metricSelector) {
            DOM.on(metricSelector, 'change', (e) => this.changeMetric(e.target.value));
        }

        // Add event listeners for time range buttons
        const timeButtons = metricsSection.querySelectorAll('.time-btn');
        timeButtons.forEach(btn => {
            DOM.on(btn, 'click', (e) => {
                timeButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.changeTimeRange(e.target.dataset.range);
            });
        });
    }

    /**
     * Render beautiful competitor cards with advanced interactions
     */
    renderCompetitorCards() {
        const cardsSection = DOM.create('div', { className: 'competitors-section' });
        cardsSection.innerHTML = `
            <div class="section-header">
                <div class="section-title">
                    <h2>Tracked Competitors</h2>
                    <span class="competitor-count">${this.competitors.length} competitors</span>
                </div>
                <div class="section-actions">
                    <button class="btn btn-secondary" onclick="competitors.showAddCompetitorModal()">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
                        </svg>
                        Add Competitor
                    </button>
                    <div class="view-toggle">
                        <button class="view-btn active" data-view="grid">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3,11H11V3H3M3,21H11V13H3M13,21H21V13H13M13,3V11H21V3"/>
                            </svg>
                        </button>
                        <button class="view-btn" data-view="list">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M9,5V9H21V5M9,19H21V15H9M9,14H21V10H9M4,9H8V5H4M4,19H8V15H4M4,14H8V10H4V14Z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div class="competitors-grid">
                ${this.competitors.map(competitor => this.renderCompetitorCard(competitor)).join('')}
            </div>
        `;
        this.container.appendChild(cardsSection);
    }

    /**
     * Render enhanced competitor card with stunning design
     */
    renderCompetitorCard(competitor) {
        const engagementTrend = competitor.engagement > 7 ? 'high' : competitor.engagement > 5 ? 'medium' : 'low';
        const positionIcon = competitor.engagement > 6.8 ? '↑' : competitor.engagement < 6.8 ? '↓' : '→';

        return `
            <div class="competitor-card ${competitor.isTracked ? 'tracked' : ''}" data-competitor="${competitor.id}">
                <div class="card-header">
                    <div class="competitor-avatar">
                        <div class="avatar-placeholder">
                            ${competitor.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div class="status-indicator ${competitor.isTracked ? 'active' : 'inactive'}"></div>
                    </div>
                    <div class="competitor-info">
                        <h3 class="competitor-name">${competitor.name}</h3>
                        <p class="competitor-title">${competitor.title}</p>
                        <div class="competitor-meta">
                            <span class="industry-tag">${competitor.industry}</span>
                            <span class="tracking-status">${competitor.isTracked ? 'Tracking' : 'Not Tracked'}</span>
                        </div>
                    </div>
                    <div class="card-actions">
                        <button class="action-btn" onclick="competitors.viewCompetitorDetails('${competitor.id}')">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/>
                            </svg>
                        </button>
                        <button class="action-btn" onclick="competitors.toggleTracking('${competitor.id}')">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="${competitor.isTracked ? 'M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M11,16.5L18,9.5L16.59,8.09L11,13.67L7.41,10.09L6,11.5L11,16.5Z' : 'M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z'}"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="card-metrics">
                    <div class="metric-row">
                        <div class="metric-item">
                            <div class="metric-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
                                </svg>
                            </div>
                            <div class="metric-data">
                                <span class="metric-value">${competitor.engagement}%</span>
                                <span class="metric-label">Engagement</span>
                            </div>
                            <div class="trend-indicator ${engagementTrend}">
                                ${positionIcon}
                            </div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M16,4C18.2,4 20,5.8 20,8S18.2,12 16,12 12,10.2 12,8 13.8,4 16,4M16,14C20.4,14 24,15.8 24,18V20H8V18C8,15.8 11.6,14 16,14Z"/>
                                </svg>
                            </div>
                            <div class="metric-data">
                                <span class="metric-value">${(competitor.followers / 1000).toFixed(1)}K</span>
                                <span class="metric-label">Followers</span>
                            </div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                </svg>
                            </div>
                            <div class="metric-data">
                                <span class="metric-value">${competitor.posts}</span>
                                <span class="metric-label">Posts</span>
                            </div>
                        </div>
                    </div>
                    <div class="performance-bar">
                        <div class="performance-fill" style="width: ${(competitor.engagement / 10) * 100}%"></div>
                    </div>
                </div>
                <div class="card-footer">
                    <div class="last-updated">
                        Updated ${this.formatTimeAgo(competitor.addedDate)}
                    </div>
                    <div class="quick-actions">
                        <button class="quick-btn" onclick="competitors.analyzeCompetitor('${competitor.id}')">Analyze</button>
                        <button class="quick-btn" onclick="competitors.compareWithMe('${competitor.id}')">Compare</button>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Format time ago helper
     */
    formatTimeAgo(date) {
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) return '1 day ago';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return `${Math.floor(diffDays / 30)} months ago`;
    }

    // Enhanced action methods
    viewCompetitorDetails(competitorId) {
        console.log(`Viewing details for competitor: ${competitorId}`);
    }

    toggleTracking(competitorId) {
        const competitor = this.competitors.find(c => c.id === competitorId);
        if (competitor) {
            competitor.isTracked = !competitor.isTracked;
            this.render(this.data);
        }
    }

    /**
     * Change metric display
     */
    changeMetric(metric) {
        console.log(`Changing metric to: ${metric}`);

        // Update metric cards based on selected metric
        const metricCards = this.container.querySelectorAll('.metric-card .metric-value');

        switch (metric) {
            case 'engagement':
                if (metricCards[0]) metricCards[0].textContent = '6.8%';
                if (metricCards[1]) metricCards[1].textContent = '8.5%';
                if (metricCards[2]) metricCards[2].textContent = '1.7%';
                break;
            case 'posts':
                if (metricCards[0]) metricCards[0].textContent = '3.2';
                if (metricCards[1]) metricCards[1].textContent = '4.1';
                if (metricCards[2]) metricCards[2].textContent = '0.9';
                break;
            case 'followers':
                if (metricCards[0]) metricCards[0].textContent = '+245';
                if (metricCards[1]) metricCards[1].textContent = '+312';
                if (metricCards[2]) metricCards[2].textContent = '67';
                break;
            case 'reach':
                if (metricCards[0]) metricCards[0].textContent = '12.4K';
                if (metricCards[1]) metricCards[1].textContent = '18.7K';
                if (metricCards[2]) metricCards[2].textContent = '6.3K';
                break;
        }

        // Update labels
        const metricLabels = this.container.querySelectorAll('.metric-card .metric-label');
        if (metricLabels[0]) metricLabels[0].textContent = `Your ${metric.charAt(0).toUpperCase() + metric.slice(1)}`;
        if (metricLabels[2]) metricLabels[2].textContent = metric === 'reach' ? 'Gap to Close' : 'Gap to Close';
    }

    /**
     * Change time range
     */
    changeTimeRange(range) {
        console.log(`Changing time range to: ${range}`);

        // Update metric values based on time range
        const metricCards = this.container.querySelectorAll('.metric-card .metric-value');
        const changeElements = this.container.querySelectorAll('.metric-card .metric-change');

        // Simulate different values for different time ranges
        const multiplier = range === '7d' ? 1 : range === '30d' ? 1.2 : range === '90d' ? 1.5 : 2;

        // Update change indicators with time-based variations
        changeElements.forEach((element, index) => {
            if (index === 0) {
                const change = (0.3 * multiplier).toFixed(1);
                element.textContent = `+${change}%`;
            } else if (index === 1) {
                const change = (0.1 * multiplier).toFixed(1);
                element.textContent = `-${change}%`;
            }
        });
    }

    analyzeCompetitor(competitorId) {
        console.log(`Analyzing competitor: ${competitorId}`);
    }

    compareWithMe(competitorId) {
        console.log(`Comparing with competitor: ${competitorId}`);
    }

    refreshInsights() {
        console.log('Refreshing AI insights...');
    }

    exportReport() {
        console.log('Exporting competitor report...');
    }

    generateStrategy() {
        console.log('Generating AI strategy...');
    }

    refreshAllData() {
        console.log('Refreshing all competitor data...');
    }

    /**
     * Render analytics charts section
     */
    renderAnalyticsCharts() {
        const chartsSection = DOM.create('div', { className: 'analytics-charts-section' });

        chartsSection.innerHTML = `
            <div class="section-header">
                <h2>Analytics & Trends</h2>
                <p>Comprehensive competitive analysis and market trends</p>
            </div>
        `;

        const chartsGrid = DOM.create('div', { className: 'charts-grid' });

        // Market Share Chart
        const marketShareChart = this.createMarketShareChart();
        chartsGrid.appendChild(marketShareChart);

        // Engagement Trends Chart
        const engagementChart = this.createEngagementTrendsChart();
        chartsGrid.appendChild(engagementChart);

        // Growth Comparison Chart
        const growthChart = this.createGrowthComparisonChart();
        chartsGrid.appendChild(growthChart);

        chartsSection.appendChild(chartsGrid);
        this.container.appendChild(chartsSection);
    }

    /**
     * Create market share chart
     */
    createMarketShareChart() {
        const chartContainer = DOM.create('div', { className: 'chart-container market-share-chart' });

        chartContainer.innerHTML = `
            <div class="chart-header">
                <h3>Market Share Analysis</h3>
                <div class="chart-controls">
                    <select class="chart-period">
                        <option value="3m">Last 3 months</option>
                        <option value="6m">Last 6 months</option>
                        <option value="1y">Last year</option>
                    </select>
                </div>
            </div>
            <div class="chart-content">
                <canvas id="market-share-chart"></canvas>
            </div>
        `;

        return chartContainer;
    }

    /**
     * Create engagement trends chart
     */
    createEngagementTrendsChart() {
        const chartContainer = DOM.create('div', { className: 'chart-container engagement-trends-chart' });

        chartContainer.innerHTML = `
            <div class="chart-header">
                <h3>Engagement Trends</h3>
                <div class="chart-legend">
                    <span class="legend-item">
                        <span class="legend-color" style="background: var(--primary-color);"></span>
                        Your Company
                    </span>
                    <span class="legend-item">
                        <span class="legend-color" style="background: var(--competitors-primary);"></span>
                        Competitors
                    </span>
                </div>
            </div>
            <div class="chart-content">
                <canvas id="engagement-trends-chart"></canvas>
            </div>
        `;

        return chartContainer;
    }

    /**
     * Create growth comparison chart
     */
    createGrowthComparisonChart() {
        const chartContainer = DOM.create('div', { className: 'chart-container growth-comparison-chart' });

        chartContainer.innerHTML = `
            <div class="chart-header">
                <h3>Growth Comparison</h3>
                <div class="chart-metrics">
                    <div class="metric">
                        <span class="metric-value">+24%</span>
                        <span class="metric-label">Your Growth</span>
                    </div>
                    <div class="metric">
                        <span class="metric-value">+18%</span>
                        <span class="metric-label">Industry Avg</span>
                    </div>
                </div>
            </div>
            <div class="chart-content">
                <canvas id="growth-comparison-chart"></canvas>
            </div>
        `;

        return chartContainer;
    }

    /**
     * Animate statistics with smooth transitions
     */
    animateStats() {
        const statElements = this.container.querySelectorAll('.stat-value, .metric-value');

        statElements.forEach((element, index) => {
            const finalValue = element.textContent;
            const numericValue = parseFloat(finalValue.replace(/[^\d.-]/g, ''));

            if (!isNaN(numericValue)) {
                element.textContent = '0';

                setTimeout(() => {
                    this.animateNumber(element, 0, numericValue, finalValue, 1000);
                }, index * 100);
            }
        });

        // Animate progress bars
        const progressBars = this.container.querySelectorAll('.progress-fill');
        progressBars.forEach((bar, index) => {
            const targetWidth = bar.style.width || bar.getAttribute('data-width') || '0%';
            bar.style.width = '0%';

            setTimeout(() => {
                bar.style.transition = 'width 1s ease-out';
                bar.style.width = targetWidth;
            }, index * 150);
        });
    }

    /**
     * Animate number from start to end value
     */
    animateNumber(element, start, end, originalText, duration) {
        const startTime = performance.now();
        const isPercentage = originalText.includes('%');
        const hasPlus = originalText.includes('+');
        const suffix = isPercentage ? '%' : '';
        const prefix = hasPlus ? '+' : '';

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = start + (end - start) * easeOut;

            if (Number.isInteger(end)) {
                element.textContent = prefix + Math.round(currentValue).toLocaleString() + suffix;
            } else {
                element.textContent = prefix + currentValue.toFixed(1) + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = originalText; // Ensure final value is exact
            }
        };

        requestAnimationFrame(animate);
    }

    /**
     * Render insights panel
     */
    renderInsightsPanel() {
        const insightsSection = DOM.create('div', { className: 'insights-panel-section' });

        insightsSection.innerHTML = `
            <div class="section-header">
                <h2>Competitive Insights</h2>
                <p>AI-powered analysis of your competitive landscape</p>
            </div>
        `;

        const insightsGrid = DOM.create('div', { className: 'insights-grid' });

        // Market Position Insight
        const positionInsight = this.createMarketPositionInsight();
        insightsGrid.appendChild(positionInsight);

        // Opportunity Analysis
        const opportunityInsight = this.createOpportunityAnalysis();
        insightsGrid.appendChild(opportunityInsight);

        // Threat Assessment
        const threatInsight = this.createThreatAssessment();
        insightsGrid.appendChild(threatInsight);

        insightsSection.appendChild(insightsGrid);
        this.container.appendChild(insightsSection);
    }

    /**
     * Create market position insight
     */
    createMarketPositionInsight() {
        const insight = DOM.create('div', { className: 'insight-card market-position' });

        insight.innerHTML = `
            <div class="insight-header">
                <h3>Market Position</h3>
                <div class="insight-score strong">Strong</div>
            </div>
            <div class="insight-content">
                <div class="position-summary">
                    <p>You're performing above industry average in engagement and content quality.</p>
                </div>
                <div class="position-metrics">
                    <div class="metric">
                        <span class="metric-label">Industry Rank</span>
                        <span class="metric-value">#3</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Market Share</span>
                        <span class="metric-value">12.4%</span>
                    </div>
                </div>
                <div class="insight-recommendations">
                    <h4>Key Strengths:</h4>
                    <ul>
                        <li>High engagement rates (8.4% vs 5.2% average)</li>
                        <li>Consistent posting schedule</li>
                        <li>Strong thought leadership content</li>
                    </ul>
                </div>
            </div>
        `;

        return insight;
    }

    /**
     * Create opportunity analysis
     */
    createOpportunityAnalysis() {
        const insight = DOM.create('div', { className: 'insight-card opportunity-analysis' });

        insight.innerHTML = `
            <div class="insight-header">
                <h3>Growth Opportunities</h3>
                <div class="insight-score opportunity">3 Found</div>
            </div>
            <div class="insight-content">
                <div class="opportunities-list">
                    <div class="opportunity-item high-impact">
                        <div class="opportunity-header">
                            <span class="impact-badge high">High Impact</span>
                            <span class="effort-badge low">Low Effort</span>
                        </div>
                        <h4>Video Content Gap</h4>
                        <p>Competitors are getting 3x more engagement with video content. Only 15% of your posts include video.</p>
                        <div class="opportunity-action">
                            <button class="btn btn-primary btn-sm">Create Video Strategy</button>
                        </div>
                    </div>
                    <div class="opportunity-item medium-impact">
                        <div class="opportunity-header">
                            <span class="impact-badge medium">Medium Impact</span>
                            <span class="effort-badge medium">Medium Effort</span>
                        </div>
                        <h4>Industry Events</h4>
                        <p>Competitors are leveraging industry events for content. Consider live-posting from conferences.</p>
                    </div>
                    <div class="opportunity-item low-impact">
                        <div class="opportunity-header">
                            <span class="impact-badge low">Low Impact</span>
                            <span class="effort-badge low">Low Effort</span>
                        </div>
                        <h4>Hashtag Optimization</h4>
                        <p>Using trending industry hashtags could increase reach by 15-20%.</p>
                    </div>
                </div>
            </div>
        `;

        return insight;
    }

    /**
     * Create threat assessment
     */
    createThreatAssessment() {
        const insight = DOM.create('div', { className: 'insight-card threat-assessment' });

        insight.innerHTML = `
            <div class="insight-header">
                <h3>Competitive Threats</h3>
                <div class="insight-score warning">2 Alerts</div>
            </div>
            <div class="insight-content">
                <div class="threats-list">
                    <div class="threat-item high-severity">
                        <div class="threat-header">
                            <span class="severity-badge high">High</span>
                            <span class="trend-indicator rising">↗️ Rising</span>
                        </div>
                        <h4>TechCorp Inc. Surge</h4>
                        <p>TechCorp Inc. has increased posting frequency by 200% and gained 15K followers in the last month.</p>
                        <div class="threat-metrics">
                            <span class="metric">+15K followers</span>
                            <span class="metric">+200% posts</span>
                            <span class="metric">12.3% engagement</span>
                        </div>
                    </div>
                    <div class="threat-item medium-severity">
                        <div class="threat-header">
                            <span class="severity-badge medium">Medium</span>
                            <span class="trend-indicator stable">→ Stable</span>
                        </div>
                        <h4>Content Overlap</h4>
                        <p>65% content similarity with InnovateLabs. Consider diversifying topics to maintain unique positioning.</p>
                    </div>
                </div>
                <div class="threat-actions">
                    <button class="btn btn-secondary btn-sm">Monitor Closely</button>
                    <button class="btn btn-primary btn-sm">Create Response Strategy</button>
                </div>
            </div>
        `;

        return insight;
    }

    /**
     * Render action center
     */
    renderActionCenter() {
        const actionSection = DOM.create('div', { className: 'action-center-section' });

        actionSection.innerHTML = `
            <div class="section-header">
                <h2>Action Center</h2>
                <p>Recommended actions based on competitive analysis</p>
            </div>
        `;

        const actionsGrid = DOM.create('div', { className: 'actions-grid' });

        // Quick Actions
        const quickActions = this.createQuickActions();
        actionsGrid.appendChild(quickActions);

        // Strategic Actions
        const strategicActions = this.createStrategicActions();
        actionsGrid.appendChild(strategicActions);

        // Monitoring Actions
        const monitoringActions = this.createMonitoringActions();
        actionsGrid.appendChild(monitoringActions);

        actionSection.appendChild(actionsGrid);
        this.container.appendChild(actionSection);
    }

    /**
     * Create quick actions panel
     */
    createQuickActions() {
        const panel = DOM.create('div', { className: 'action-panel quick-actions' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Quick Actions</h3>
                <span class="panel-badge">Immediate</span>
            </div>
            <div class="panel-content">
                <div class="action-list">
                    <div class="action-item">
                        <div class="action-icon">📊</div>
                        <div class="action-content">
                            <h4>Export Competitor Report</h4>
                            <p>Generate detailed PDF report for stakeholders</p>
                        </div>
                        <button class="action-btn" onclick="competitors.exportReport()">Export</button>
                    </div>
                    <div class="action-item">
                        <div class="action-icon">🔔</div>
                        <div class="action-content">
                            <h4>Set Competitor Alerts</h4>
                            <p>Get notified when competitors post or gain followers</p>
                        </div>
                        <button class="action-btn" onclick="competitors.setupAlerts()">Setup</button>
                    </div>
                    <div class="action-item">
                        <div class="action-icon">📈</div>
                        <div class="action-content">
                            <h4>Benchmark Analysis</h4>
                            <p>Compare your metrics against top performers</p>
                        </div>
                        <button class="action-btn" onclick="competitors.runBenchmark()">Analyze</button>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create strategic actions panel
     */
    createStrategicActions() {
        const panel = DOM.create('div', { className: 'action-panel strategic-actions' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Strategic Actions</h3>
                <span class="panel-badge">Long-term</span>
            </div>
            <div class="panel-content">
                <div class="action-list">
                    <div class="action-item priority-high">
                        <div class="action-priority">High</div>
                        <div class="action-content">
                            <h4>Video Content Strategy</h4>
                            <p>Develop video content plan to match competitor engagement</p>
                            <div class="action-timeline">Timeline: 2-4 weeks</div>
                        </div>
                        <button class="action-btn primary" onclick="competitors.createVideoStrategy()">Start</button>
                    </div>
                    <div class="action-item priority-medium">
                        <div class="action-priority">Medium</div>
                        <div class="action-content">
                            <h4>Thought Leadership Campaign</h4>
                            <p>Position yourself as industry expert in underserved topics</p>
                            <div class="action-timeline">Timeline: 1-2 months</div>
                        </div>
                        <button class="action-btn" onclick="competitors.planThoughtLeadership()">Plan</button>
                    </div>
                </div>
            </div>
        `;

        return panel;
    }

    /**
     * Create monitoring actions panel
     */
    createMonitoringActions() {
        const panel = DOM.create('div', { className: 'action-panel monitoring-actions' });

        panel.innerHTML = `
            <div class="panel-header">
                <h3>Monitoring & Tracking</h3>
                <span class="panel-badge">Ongoing</span>
            </div>
            <div class="panel-content">
                <div class="monitoring-controls">
                    <div class="control-group">
                        <label>Monitoring Frequency</label>
                        <select class="monitoring-frequency">
                            <option value="daily">Daily</option>
                            <option value="weekly" selected>Weekly</option>
                            <option value="monthly">Monthly</option>
                        </select>
                    </div>
                    <div class="control-group">
                        <label>Alert Threshold</label>
                        <select class="alert-threshold">
                            <option value="low">Low sensitivity</option>
                            <option value="medium" selected>Medium sensitivity</option>
                            <option value="high">High sensitivity</option>
                        </select>
                    </div>
                </div>
                <div class="monitoring-status">
                    <div class="status-item active">
                        <span class="status-indicator"></span>
                        <span>Competitor tracking: Active</span>
                    </div>
                    <div class="status-item active">
                        <span class="status-indicator"></span>
                        <span>Engagement monitoring: Active</span>
                    </div>
                    <div class="status-item inactive">
                        <span class="status-indicator"></span>
                        <span>Content alerts: Inactive</span>
                    </div>
                </div>
                <div class="monitoring-actions-buttons">
                    <button class="btn btn-secondary" onclick="competitors.configureMonitoring()">Configure</button>
                    <button class="btn btn-primary" onclick="competitors.enableAllMonitoring()">Enable All</button>
                </div>
            </div>
        `;

        return panel;
    }
}

// Create global instance
const competitors = new Competitors();

// Make available globally
window.Competitors = Competitors;
window.competitors = competitors;

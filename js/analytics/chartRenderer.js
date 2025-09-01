/**
 * LinkedIn Analytics Pro - Chart Renderer
 * Handles rendering of charts using Chart.js
 */

class ChartRenderer {
    constructor() {
        this.charts = new Map();
        this.isChartJsReady = false;

        // Check if Chart.js is available immediately
        if (typeof Chart !== 'undefined') {
            this.isChartJsReady = true;
            console.log('Chart.js is ready at construction time');
        } else {
            console.log('Chart.js not ready at construction time, will check later');
            // Don't fail construction, just mark as not ready
        }
    }

    checkChartJsAvailability() {
        if (typeof Chart !== 'undefined') {
            this.isChartJsReady = true;
            console.log('Chart.js is ready');
        } else {
            console.warn('Chart.js is not yet available. Charts will be rendered when it becomes available.');
            // Try again after a short delay
            setTimeout(() => this.checkChartJsAvailability(), 100);
        }
    }

    ensureChartJsReady() {
        // Always check Chart availability before rendering
        if (typeof Chart === 'undefined') {
            throw new Error('Chart.js is not available. Please ensure Chart.js is loaded.');
        }

        if (!this.isChartJsReady) {
            console.log('Chart.js detected, marking as ready');
            this.isChartJsReady = true;
        }
    }

    isReady() {
        // Always check current Chart availability
        const chartAvailable = typeof Chart !== 'undefined';
        if (chartAvailable && !this.isChartJsReady) {
            this.isChartJsReady = true;
        }
        return chartAvailable;
    }

    getDefaultOptions() {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            family: APP_CONFIG.charts?.fontFamily || 'system-ui'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: APP_CONFIG.charts?.colors?.primary || '#0077B5',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: true,
                    intersect: false,
                    mode: 'index'
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        },
                        color: '#6B7280'
                    }
                },
                y: {
                    grid: {
                        color: '#F3F4F6',
                        borderDash: [2, 2]
                    },
                    ticks: {
                        font: {
                            size: 11
                        },
                        color: '#6B7280'
                    }
                }
            },
            animation: {
                duration: APP_CONFIG.charts?.animation?.duration || 750,
                easing: APP_CONFIG.charts?.animation?.easing || 'easeInOutQuart'
            }
        };
    }

    /**
     * Render line chart
     */
    renderLineChart(canvasId, data, options = {}) {
        this.ensureChartJsReady();

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.error(`Canvas element with id '${canvasId}' not found`);
            return null;
        }

        // Destroy existing chart if it exists
        this.destroyChart(canvasId);

        const ctx = canvas.getContext('2d');
        const defaultOptions = this.getDefaultOptions();
        const chartOptions = this.mergeOptions(defaultOptions, {
            type: 'line',
            plugins: {
                legend: {
                    display: data.datasets.length > 1
                }
            },
            scales: {
                y: {
                    ...defaultOptions.scales.y,
                    beginAtZero: true
                }
            }
        }, options);

        const chart = new Chart(ctx, {
            type: 'line',
            data: this.processLineChartData(data),
            options: chartOptions
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    /**
     * Render bar chart
     */
    renderBarChart(canvasId, data, options = {}) {
        this.ensureChartJsReady();

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.error(`Canvas element with id '${canvasId}' not found`);
            return null;
        }

        this.destroyChart(canvasId);

        const ctx = canvas.getContext('2d');
        const defaultOptions = this.getDefaultOptions();
        const chartOptions = this.mergeOptions(defaultOptions, {
            type: 'bar',
            scales: {
                y: {
                    ...defaultOptions.scales.y,
                    beginAtZero: true
                }
            }
        }, options);

        const chart = new Chart(ctx, {
            type: 'bar',
            data: this.processBarChartData(data),
            options: chartOptions
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    /**
     * Render doughnut chart
     */
    renderDoughnutChart(canvasId, data, options = {}) {
        this.ensureChartJsReady();

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.error(`Canvas element with id '${canvasId}' not found`);
            return null;
        }

        this.destroyChart(canvasId);

        const ctx = canvas.getContext('2d');
        const defaultOptions = this.getDefaultOptions();
        const chartOptions = this.mergeOptions(defaultOptions, {
            type: 'doughnut',
            plugins: {
                legend: {
                    position: 'right'
                }
            },
            scales: {} // Remove scales for doughnut chart
        }, options);

        const chart = new Chart(ctx, {
            type: 'doughnut',
            data: this.processDoughnutChartData(data),
            options: chartOptions
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    /**
     * Render area chart
     */
    renderAreaChart(canvasId, data, options = {}) {
        const processedData = this.processLineChartData(data);
        
        // Add fill property to datasets
        processedData.datasets.forEach((dataset, index) => {
            dataset.fill = index === 0 ? 'origin' : `-${index}`;
            dataset.backgroundColor = this.addAlpha(dataset.borderColor, 0.1);
        });

        return this.renderLineChart(canvasId, processedData, options);
    }

    /**
     * Render mixed chart (line + bar)
     */
    renderMixedChart(canvasId, data, options = {}) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.error(`Canvas element with id '${canvasId}' not found`);
            return null;
        }

        this.destroyChart(canvasId);

        const ctx = canvas.getContext('2d');
        const defaultOptions = this.getDefaultOptions();
        const chartOptions = this.mergeOptions(defaultOptions, {
            scales: {
                y: {
                    ...defaultOptions.scales.y,
                    beginAtZero: true
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        },
                        color: '#6B7280'
                    }
                }
            }
        }, options);

        const chart = new Chart(ctx, {
            type: 'bar',
            data: this.processMixedChartData(data),
            options: chartOptions
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    /**
     * Process line chart data
     */
    processLineChartData(data) {
        const colors = APP_CONFIG.charts?.colors || {};
        const defaultColors = [
            colors.primary || '#0077B5',
            colors.secondary || '#00A86B',
            colors.warning || '#FF6B35',
            colors.info || '#3498DB'
        ];

        return {
            labels: data.labels || [],
            datasets: (data.datasets || []).map((dataset, index) => ({
                label: dataset.label || `Dataset ${index + 1}`,
                data: dataset.data || [],
                borderColor: dataset.borderColor || defaultColors[index % defaultColors.length],
                backgroundColor: dataset.backgroundColor || this.addAlpha(defaultColors[index % defaultColors.length], 0.1),
                borderWidth: dataset.borderWidth || 2,
                pointRadius: dataset.pointRadius || 4,
                pointHoverRadius: dataset.pointHoverRadius || 6,
                tension: dataset.tension || 0.4,
                fill: dataset.fill || false
            }))
        };
    }

    /**
     * Process bar chart data
     */
    processBarChartData(data) {
        const colors = APP_CONFIG.charts?.colors || {};
        const defaultColor = colors.primary || '#0077B5';

        return {
            labels: data.labels || [],
            datasets: (data.datasets || []).map((dataset, index) => ({
                label: dataset.label || `Dataset ${index + 1}`,
                data: dataset.data || [],
                backgroundColor: dataset.backgroundColor || this.generateColorArray(data.labels?.length || 0, defaultColor),
                borderColor: dataset.borderColor || defaultColor,
                borderWidth: dataset.borderWidth || 1,
                borderRadius: dataset.borderRadius || 4,
                borderSkipped: false
            }))
        };
    }

    /**
     * Process doughnut chart data
     */
    processDoughnutChartData(data) {
        const colors = APP_CONFIG.charts?.colors?.gradient || [
            '#0077B5', '#4A9FD1', '#87CEEB', '#00A86B', '#FF6B35'
        ];

        return {
            labels: data.labels || [],
            datasets: [{
                data: data.data || [],
                backgroundColor: this.generateColorArray(data.labels?.length || 0, colors),
                borderColor: '#ffffff',
                borderWidth: 2,
                hoverBorderWidth: 3
            }]
        };
    }

    /**
     * Process mixed chart data
     */
    processMixedChartData(data) {
        const colors = APP_CONFIG.charts?.colors || {};
        
        return {
            labels: data.labels || [],
            datasets: (data.datasets || []).map((dataset, index) => ({
                type: dataset.type || 'bar',
                label: dataset.label || `Dataset ${index + 1}`,
                data: dataset.data || [],
                backgroundColor: dataset.backgroundColor || this.addAlpha(colors.primary || '#0077B5', 0.7),
                borderColor: dataset.borderColor || colors.primary || '#0077B5',
                borderWidth: dataset.borderWidth || 2,
                yAxisID: dataset.yAxisID || 'y',
                tension: dataset.tension || 0.4,
                fill: dataset.fill || false
            }))
        };
    }

    /**
     * Generate color array for multiple data points
     */
    generateColorArray(count, baseColor) {
        if (Array.isArray(baseColor)) {
            return baseColor.slice(0, count);
        }

        const colors = [];
        for (let i = 0; i < count; i++) {
            const opacity = 0.8 - (i * 0.1);
            colors.push(this.addAlpha(baseColor, Math.max(opacity, 0.3)));
        }
        return colors;
    }

    /**
     * Add alpha channel to color
     */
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

    /**
     * Merge chart options
     */
    mergeOptions(...options) {
        return options.reduce((merged, option) => {
            return this.deepMerge(merged, option);
        }, {});
    }

    /**
     * Deep merge objects
     */
    deepMerge(target, source) {
        const result = { ...target };
        
        for (const key in source) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                result[key] = this.deepMerge(result[key] || {}, source[key]);
            } else {
                result[key] = source[key];
            }
        }
        
        return result;
    }

    /**
     * Update chart data
     */
    updateChart(canvasId, newData) {
        const chart = this.charts.get(canvasId);
        if (!chart) {
            console.warn(`Chart with id '${canvasId}' not found`);
            return;
        }

        chart.data = newData;
        chart.update('active');
    }

    /**
     * Destroy chart
     */
    destroyChart(canvasId) {
        const chart = this.charts.get(canvasId);
        if (chart) {
            chart.destroy();
            this.charts.delete(canvasId);
        }
    }

    /**
     * Destroy all charts
     */
    destroyAllCharts() {
        this.charts.forEach((chart, canvasId) => {
            chart.destroy();
        });
        this.charts.clear();
    }

    /**
     * Resize all charts
     */
    handleResize() {
        this.charts.forEach(chart => {
            chart.resize();
        });
    }

    /**
     * Get chart instance
     */
    getChart(canvasId) {
        return this.charts.get(canvasId);
    }

    /**
     * Export chart as image
     */
    exportChart(canvasId, format = 'png') {
        const chart = this.charts.get(canvasId);
        if (!chart) {
            console.warn(`Chart with id '${canvasId}' not found`);
            return null;
        }

        return chart.toBase64Image(format);
    }

    /**
     * Create trend chart for dashboard
     */
    renderTrendChart(canvasId, trendData, title = 'Trend') {
        const data = {
            labels: trendData.map(item => item.label),
            datasets: [{
                label: title,
                data: trendData.map(item => item.count || item.value),
                borderColor: APP_CONFIG.charts?.colors?.primary || '#0077B5',
                backgroundColor: this.addAlpha(APP_CONFIG.charts?.colors?.primary || '#0077B5', 0.1),
                tension: 0.4,
                fill: true
            }]
        };

        return this.renderLineChart(canvasId, data, {
            plugins: {
                legend: {
                    display: false
                }
            }
        });
    }

    /**
     * Create comparison chart
     */
    renderComparisonChart(canvasId, data, title = 'Comparison') {
        const chartData = {
            labels: data.map(item => item.name),
            datasets: [{
                label: title,
                data: data.map(item => item.value),
                backgroundColor: this.generateColorArray(data.length, APP_CONFIG.charts?.colors?.primary || '#0077B5')
            }]
        };

        return this.renderBarChart(canvasId, chartData, {
            plugins: {
                legend: {
                    display: false
                }
            }
        });
    }

    /**
     * Create distribution chart
     */
    renderDistributionChart(canvasId, data, title = 'Distribution') {
        const chartData = {
            labels: data.map(item => item.name),
            data: data.map(item => item.value)
        };

        return this.renderDoughnutChart(canvasId, chartData, {
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        });
    }
}

// Create global instance with deferred initialization
let chartRenderer;

function initializeChartRenderer() {
    if (chartRenderer) {
        return chartRenderer; // Already initialized
    }

    try {
        chartRenderer = new ChartRenderer();
        console.log('ChartRenderer instance created successfully');
        return chartRenderer;
    } catch (error) {
        console.error('Failed to create ChartRenderer instance:', error);
        // Create a fallback chartRenderer with placeholder methods
        chartRenderer = {
            isChartJsReady: false,
            isReady: () => typeof Chart !== 'undefined',
            renderLineChart: (canvasId) => {
                console.error('ChartRenderer not available - creating placeholder');
                const canvas = document.getElementById(canvasId);
                if (canvas) {
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#f8f9fa';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = '#6c757d';
                    ctx.font = '16px Arial';
                    ctx.textAlign = 'center';
                    ctx.fillText('Chart.js not available', canvas.width/2, canvas.height/2);
                }
            },
            renderBarChart: (canvasId) => chartRenderer.renderLineChart(canvasId),
            renderDoughnutChart: (canvasId) => chartRenderer.renderLineChart(canvasId),
            renderAreaChart: (canvasId) => chartRenderer.renderLineChart(canvasId),
            handleResize: () => console.warn('ChartRenderer not available for resize')
        };
        return chartRenderer;
    }
}

// Initialize immediately if Chart.js is available, otherwise defer
if (typeof Chart !== 'undefined') {
    chartRenderer = initializeChartRenderer();
} else {
    // Create a proxy that will initialize on first use
    chartRenderer = {
        isReady: () => {
            if (!chartRenderer._initialized) {
                chartRenderer = initializeChartRenderer();
                chartRenderer._initialized = true;
            }
            return chartRenderer.isReady();
        },
        renderLineChart: (...args) => {
            if (!chartRenderer._initialized) {
                chartRenderer = initializeChartRenderer();
                chartRenderer._initialized = true;
            }
            return chartRenderer.renderLineChart(...args);
        },
        renderBarChart: (...args) => {
            if (!chartRenderer._initialized) {
                chartRenderer = initializeChartRenderer();
                chartRenderer._initialized = true;
            }
            return chartRenderer.renderBarChart(...args);
        },
        renderDoughnutChart: (...args) => {
            if (!chartRenderer._initialized) {
                chartRenderer = initializeChartRenderer();
                chartRenderer._initialized = true;
            }
            return chartRenderer.renderDoughnutChart(...args);
        },
        renderAreaChart: (...args) => {
            if (!chartRenderer._initialized) {
                chartRenderer = initializeChartRenderer();
                chartRenderer._initialized = true;
            }
            return chartRenderer.renderAreaChart(...args);
        },
        handleResize: (...args) => {
            if (!chartRenderer._initialized) {
                chartRenderer = initializeChartRenderer();
                chartRenderer._initialized = true;
            }
            return chartRenderer.handleResize(...args);
        }
    };
}

// Make available globally
window.ChartRenderer = ChartRenderer;
window.chartRenderer = chartRenderer;

// Handle window resize with error handling
if (typeof PerformanceUtils !== 'undefined' && PerformanceUtils.debounce) {
    window.addEventListener('resize', PerformanceUtils.debounce(() => {
        if (chartRenderer && chartRenderer.handleResize) {
            chartRenderer.handleResize();
        }
    }, 250));
} else {
    console.warn('PerformanceUtils not available, resize handling disabled');
}

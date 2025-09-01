/**
 * LinkedIn Analytics Pro - Tutorial Component
 * Interactive tutorial and feature walkthrough system
 */

class Tutorial {
    constructor() {
        this.currentStep = 0;
        this.isActive = false;
        this.overlay = null;
        this.modal = null;
        this.highlight = null;
        this.tooltip = null;
        this.steps = [];
        this.onComplete = null;
        this.onSkip = null;
    }

    /**
     * Initialize tutorial system
     */
    init() {
        this.createTutorialElements();
        this.setupEventListeners();
    }

    /**
     * Create tutorial DOM elements
     */
    createTutorialElements() {
        // Create overlay
        this.overlay = DOM.create('div', {
            className: 'tutorial-overlay',
            innerHTML: `
                <div class="tutorial-modal">
                    <button class="tutorial-close">&times;</button>
                    <div class="tutorial-progress">
                        <div class="tutorial-progress-fill"></div>
                    </div>
                    <div class="tutorial-content">
                        <!-- Content will be inserted here -->
                    </div>
                    <div class="tutorial-buttons">
                        <button class="btn btn-secondary tutorial-prev" style="display: none;">Previous</button>
                        <button class="btn btn-primary tutorial-next">Next</button>
                    </div>
                </div>
            `
        });

        // Create highlight element
        this.highlight = DOM.create('div', {
            className: 'tutorial-highlight',
            style: 'display: none;'
        });

        // Create tooltip element
        this.tooltip = DOM.create('div', {
            className: 'tutorial-tooltip',
            style: 'display: none;'
        });

        // Add to document
        document.body.appendChild(this.overlay);
        document.body.appendChild(this.highlight);
        document.body.appendChild(this.tooltip);

        // Get references to modal elements
        this.modal = this.overlay.querySelector('.tutorial-modal');
        this.progressFill = this.overlay.querySelector('.tutorial-progress-fill');
        this.content = this.overlay.querySelector('.tutorial-content');
        this.prevBtn = this.overlay.querySelector('.tutorial-prev');
        this.nextBtn = this.overlay.querySelector('.tutorial-next');
        this.closeBtn = this.overlay.querySelector('.tutorial-close');
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        DOM.on(this.closeBtn, 'click', () => this.skip());
        DOM.on(this.prevBtn, 'click', () => this.previousStep());
        DOM.on(this.nextBtn, 'click', () => this.nextStep());
        
        // Close on overlay click
        DOM.on(this.overlay, 'click', (e) => {
            if (e.target === this.overlay) {
                this.skip();
            }
        });

        // Keyboard navigation
        DOM.on(document, 'keydown', (e) => {
            if (!this.isActive) return;
            
            switch (e.key) {
                case 'Escape':
                    this.skip();
                    break;
                case 'ArrowLeft':
                    this.previousStep();
                    break;
                case 'ArrowRight':
                    this.nextStep();
                    break;
            }
        });
    }

    /**
     * Start tutorial with given steps
     */
    start(steps, options = {}) {
        this.steps = steps;
        this.currentStep = 0;
        this.isActive = true;
        this.onComplete = options.onComplete || null;
        this.onSkip = options.onSkip || null;

        DOM.show(this.overlay);
        this.showStep(0);
    }

    /**
     * Show specific step
     */
    showStep(stepIndex) {
        if (stepIndex < 0 || stepIndex >= this.steps.length) return;

        const step = this.steps[stepIndex];
        this.currentStep = stepIndex;

        // Update progress
        const progress = ((stepIndex + 1) / this.steps.length) * 100;
        this.progressFill.style.width = progress + '%';

        // Update content
        this.content.innerHTML = `
            <div class="tutorial-step">
                <h3>${step.title}</h3>
                <div class="tutorial-step-content">${step.content}</div>
            </div>
        `;

        // Update buttons
        this.prevBtn.style.display = stepIndex > 0 ? 'block' : 'none';
        
        if (stepIndex === this.steps.length - 1) {
            this.nextBtn.textContent = step.completeText || 'Complete';
        } else {
            this.nextBtn.textContent = step.nextText || 'Next';
        }

        // Handle highlighting
        if (step.highlight) {
            setTimeout(() => {
                this.highlightElement(step.highlight, step.tooltip);
            }, 300);
        } else {
            this.hideHighlight();
        }

        // Execute step action if provided
        if (step.action && typeof step.action === 'function') {
            setTimeout(step.action, 500);
        }
    }

    /**
     * Go to next step
     */
    nextStep() {
        if (this.currentStep < this.steps.length - 1) {
            this.showStep(this.currentStep + 1);
        } else {
            this.complete();
        }
    }

    /**
     * Go to previous step
     */
    previousStep() {
        if (this.currentStep > 0) {
            this.showStep(this.currentStep - 1);
        }
    }

    /**
     * Complete tutorial
     */
    complete() {
        this.isActive = false;
        DOM.hide(this.overlay);
        this.hideHighlight();
        
        if (this.onComplete) {
            this.onComplete();
        }
    }

    /**
     * Skip tutorial
     */
    skip() {
        this.isActive = false;
        DOM.hide(this.overlay);
        this.hideHighlight();
        
        if (this.onSkip) {
            this.onSkip();
        }
    }

    /**
     * Highlight element
     */
    highlightElement(selector, tooltipText) {
        const element = DOM.query(selector);
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

        // Position highlight
        this.highlight.style.display = 'block';
        this.highlight.style.left = (rect.left + scrollLeft - 5) + 'px';
        this.highlight.style.top = (rect.top + scrollTop - 5) + 'px';
        this.highlight.style.width = (rect.width + 10) + 'px';
        this.highlight.style.height = (rect.height + 10) + 'px';

        // Position tooltip
        if (tooltipText) {
            this.tooltip.textContent = tooltipText;
            this.tooltip.style.display = 'block';
            
            const tooltipRect = this.tooltip.getBoundingClientRect();
            const tooltipLeft = rect.left + scrollLeft + (rect.width / 2) - (tooltipRect.width / 2);
            const tooltipTop = rect.top + scrollTop - tooltipRect.height - 15;
            
            this.tooltip.style.left = Math.max(10, tooltipLeft) + 'px';
            this.tooltip.style.top = Math.max(10, tooltipTop) + 'px';
        }

        // Scroll element into view
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'center'
        });
    }

    /**
     * Hide highlight and tooltip
     */
    hideHighlight() {
        DOM.hide(this.highlight);
        DOM.hide(this.tooltip);
    }

    /**
     * Create feature introduction tutorial
     */
    static createFeatureIntro() {
        return [
            {
                title: "Welcome to Pimp My LinkedIn Pro!",
                content: `
                    <div class="tutorial-welcome">
                        <div class="tutorial-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.5,2H3.5C2.67,2 2,2.67 2,3.5V20.5C2,21.33 2.67,22 3.5,22H20.5C21.33,22 22,21.33 22,20.5V3.5C22,2.67 21.33,2 20.5,2M8,19H5V10H8V19M6.5,8.25C5.5,8.25 4.75,7.5 4.75,6.5C4.75,5.5 5.5,4.75 6.5,4.75C7.5,4.75 8.25,5.5 8.25,6.5C8.25,7.5 7.5,8.25 6.5,8.25M19,19H16V14.25C16,13.19 15.81,11.31 13.94,11.31C12.04,11.31 11.76,12.94 11.76,14.13V19H8.76V10H11.64V11.21H11.68C12.05,10.59 12.84,9.94 14.09,9.94C17.14,9.94 19,11.74 19,13.71V19Z"/>
                            </svg>
                        </div>
                        <p>Transform your LinkedIn data into powerful insights with our AI-powered analytics platform.</p>
                        <div class="tutorial-features">
                            <div class="tutorial-feature">
                                <strong>📊 Analytics Dashboard</strong>
                                <span>Real-time metrics and performance tracking</span>
                            </div>
                            <div class="tutorial-feature">
                                <strong>👥 Audience Intelligence</strong>
                                <span>Deep insights into your professional network</span>
                            </div>
                            <div class="tutorial-feature">
                                <strong>🤖 AI Recommendations</strong>
                                <span>Smart suggestions for content optimization</span>
                            </div>
                        </div>
                    </div>
                `,
                highlight: null,
                tooltip: null
            },
            {
                title: "Navigation Overview",
                content: `
                    <p>Use the navigation bar to explore different sections of your analytics:</p>
                    <ul>
                        <li><strong>Dashboard:</strong> Overview of key metrics and trends</li>
                        <li><strong>Audience:</strong> Network analysis and demographic insights</li>
                        <li><strong>Content AI:</strong> AI-powered content optimization</li>
                        <li><strong>Competitors:</strong> Benchmark against industry leaders</li>
                        <li><strong>Reports:</strong> Generate and export detailed reports</li>
                    </ul>
                    <p>Click on any tab to switch between sections.</p>
                `,
                highlight: ".navigation",
                tooltip: "Navigate between different analytics sections"
            },
            {
                title: "Key Metrics Cards",
                content: `
                    <p>These metric cards provide a quick overview of your LinkedIn performance:</p>
                    <ul>
                        <li><strong>Total Connections:</strong> Your network size and growth</li>
                        <li><strong>Posts Created:</strong> Content creation activity</li>
                        <li><strong>Engagement Rate:</strong> How well your content performs</li>
                        <li><strong>Network Growth:</strong> New connections over time</li>
                    </ul>
                    <p>Each card shows the current value and trend compared to the previous period.</p>
                `,
                highlight: ".metrics-row",
                tooltip: "Key performance indicators at a glance"
            },
            {
                title: "Interactive Charts",
                content: `
                    <p>Charts provide visual insights into your LinkedIn performance:</p>
                    <ul>
                        <li><strong>Trend Analysis:</strong> Track performance over time</li>
                        <li><strong>Comparison Views:</strong> Compare different metrics</li>
                        <li><strong>Interactive Elements:</strong> Hover for detailed information</li>
                        <li><strong>Export Options:</strong> Save charts as images</li>
                    </ul>
                    <p>Use the chart controls to switch between different visualization types.</p>
                `,
                highlight: ".charts-section",
                tooltip: "Interactive charts show your performance trends"
            },
            {
                title: "AI Recommendations",
                content: `
                    <p>Our AI analyzes your data to provide personalized recommendations:</p>
                    <ul>
                        <li><strong>Content Optimization:</strong> Improve post engagement</li>
                        <li><strong>Network Growth:</strong> Strategic connection suggestions</li>
                        <li><strong>Posting Schedule:</strong> Optimal timing for content</li>
                        <li><strong>Trend Analysis:</strong> Relevant topics in your industry</li>
                    </ul>
                    <p>Recommendations are updated based on your latest activity and performance.</p>
                `,
                highlight: ".recommendations-panel",
                tooltip: "AI-powered insights and recommendations"
            },
            {
                title: "Export and Reports",
                content: `
                    <p>Generate professional reports for analysis or sharing:</p>
                    <ul>
                        <li><strong>Summary Reports:</strong> Executive overview of performance</li>
                        <li><strong>Detailed Analytics:</strong> In-depth metrics and trends</li>
                        <li><strong>Custom Exports:</strong> Choose specific data to export</li>
                        <li><strong>Multiple Formats:</strong> CSV, PDF, and image exports</li>
                    </ul>
                    <p>Use the export button in the header to access reporting options.</p>
                `,
                highlight: "#export-data",
                tooltip: "Export your analytics data and reports"
            },
            {
                title: "Ready to Explore!",
                content: `
                    <div class="tutorial-complete">
                        <div class="tutorial-icon success">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"/>
                            </svg>
                        </div>
                        <p>You're all set! Start exploring your LinkedIn analytics and discover insights about your professional presence.</p>
                        <div class="tutorial-tips">
                            <h4>💡 Pro Tips:</h4>
                            <ul>
                                <li>Check your dashboard regularly to track progress</li>
                                <li>Use AI recommendations to optimize your content</li>
                                <li>Export reports to share with your team</li>
                                <li>Monitor audience insights to grow strategically</li>
                            </ul>
                        </div>
                    </div>
                `,
                highlight: null,
                tooltip: null,
                completeText: "Start Exploring"
            }
        ];
    }

    /**
     * Create data import tutorial
     */
    static createDataImportTutorial() {
        return [
            {
                title: "Import Your LinkedIn Data",
                content: `
                    <p>To get started with your personalized analytics, you'll need to import your LinkedIn data:</p>
                    <ol>
                        <li><strong>Export from LinkedIn:</strong> Go to LinkedIn Settings → Privacy → Get a copy of your data</li>
                        <li><strong>Select data types:</strong> Choose connections, posts, reactions, and messages</li>
                        <li><strong>Wait for email:</strong> LinkedIn will send you a download link</li>
                        <li><strong>Upload here:</strong> Drag and drop your CSV files</li>
                    </ol>
                    <p>Don't worry - all processing happens locally in your browser for complete privacy.</p>
                `,
                highlight: ".file-upload",
                tooltip: "Drag and drop your LinkedIn CSV files here"
            },
            {
                title: "Supported File Types",
                content: `
                    <p>LinkedIn Analytics Pro supports these data types from your LinkedIn export:</p>
                    <ul>
                        <li><strong>Connections.csv:</strong> Your professional network</li>
                        <li><strong>Posts.csv:</strong> Your LinkedIn posts and shares</li>
                        <li><strong>Reactions.csv:</strong> Posts you've liked or reacted to</li>
                        <li><strong>Messages.csv:</strong> Your LinkedIn conversations</li>
                        <li><strong>Profile.csv:</strong> Your profile information</li>
                    </ul>
                    <p>You can upload any combination of these files - the more data you provide, the better your insights!</p>
                `,
                highlight: null,
                tooltip: null
            },
            {
                title: "Data Processing",
                content: `
                    <p>Once you upload your files, our system will:</p>
                    <ol>
                        <li><strong>Validate:</strong> Check file format and data quality</li>
                        <li><strong>Process:</strong> Clean and analyze your data</li>
                        <li><strong>Generate:</strong> Create metrics and insights</li>
                        <li><strong>Visualize:</strong> Build charts and dashboards</li>
                    </ol>
                    <p>This usually takes just a few seconds, even for large datasets.</p>
                `,
                highlight: "#process-data",
                tooltip: "Click here after uploading files to process your data"
            }
        ];
    }
}

// Create global instance
const tutorial = new Tutorial();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    tutorial.init();
});

// Make available globally
window.Tutorial = Tutorial;
window.tutorial = tutorial;

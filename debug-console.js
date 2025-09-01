// LinkedIn Analytics Pro - Debug Console
// Run this in browser console to check application state

console.log('=== LinkedIn Analytics Pro Debug Console ===');

// Check dependencies
console.log('\n1. External Dependencies:');
console.log('Chart.js:', typeof Chart !== 'undefined' ? `✓ v${Chart.version}` : '✗ Not loaded');

// Check utilities
console.log('\n2. Utility Classes:');
const utilities = ['APP_CONFIG', 'DOM', 'StorageManager', 'csvParser', 'dataProcessor', 'DemoData', 'metricsCalculator'];
utilities.forEach(util => {
    console.log(`${util}:`, typeof window[util] !== 'undefined' ? '✓' : '✗');
});

// Check chart renderer
console.log('\n3. Chart Renderer:');
console.log('chartRenderer:', typeof chartRenderer !== 'undefined' ? '✓' : '✗');
if (typeof chartRenderer !== 'undefined') {
    console.log('  - isReady:', chartRenderer.isReady ? chartRenderer.isReady() : 'N/A');
    console.log('  - isChartJsReady:', chartRenderer.isChartJsReady);
}

// Check AI components
console.log('\n4. AI Components:');
const aiComponents = ['ContentAnalyzer', 'RecommendationEngine'];
aiComponents.forEach(comp => {
    console.log(`${comp}:`, typeof window[comp] !== 'undefined' ? '✓' : '✗');
});

// Check UI components
console.log('\n5. UI Components:');
const uiComponents = ['dashboard', 'competitors', 'audience', 'contentAI', 'reports'];
uiComponents.forEach(comp => {
    console.log(`${comp}:`, typeof window[comp] !== 'undefined' ? '✓' : '✗');
});

// Check main app
console.log('\n6. Main Application:');
console.log('app:', typeof app !== 'undefined' ? '✓' : '✗');
if (typeof app !== 'undefined') {
    console.log('  - hasData:', app.hasData);
    console.log('  - currentTab:', app.currentTab);
    console.log('  - data keys:', app.data ? Object.keys(app.data) : 'No data');
}

// Check DOM elements
console.log('\n7. DOM Elements:');
const elements = ['app', 'loading-screen', 'welcome-screen', 'main-content'];
elements.forEach(id => {
    const el = document.getElementById(id);
    console.log(`#${id}:`, el ? '✓' : '✗');
    if (el) {
        console.log(`  - display:`, getComputedStyle(el).display);
        console.log(`  - visibility:`, getComputedStyle(el).visibility);
    }
});

// Check CSS variables
console.log('\n8. CSS Variables:');
const style = getComputedStyle(document.documentElement);
const cssVars = ['--primary-color', '--font-family-base', '--spacing-md'];
cssVars.forEach(varName => {
    const value = style.getPropertyValue(varName).trim();
    console.log(`${varName}:`, value || '✗ Not defined');
});

// Test functions
console.log('\n9. Test Functions Available:');
console.log('Run: testChartRendering() - Test chart creation');
console.log('Run: testDemoData() - Test demo data loading');
console.log('Run: testComponentRendering() - Test component rendering');

// Test chart rendering
window.testChartRendering = function() {
    console.log('\n=== Testing Chart Rendering ===');
    if (typeof chartRenderer === 'undefined') {
        console.error('ChartRenderer not available');
        return;
    }
    
    // Create a test canvas
    const testCanvas = document.createElement('canvas');
    testCanvas.id = 'debug-test-chart';
    testCanvas.width = 400;
    testCanvas.height = 200;
    document.body.appendChild(testCanvas);
    
    const testData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        data: [12, 19, 3, 5, 2]
    };
    
    try {
        chartRenderer.renderLineChart('debug-test-chart', testData);
        console.log('✓ Chart rendering successful');
    } catch (error) {
        console.error('✗ Chart rendering failed:', error);
    }
    
    // Clean up
    setTimeout(() => {
        document.body.removeChild(testCanvas);
    }, 3000);
};

// Test demo data
window.testDemoData = function() {
    console.log('\n=== Testing Demo Data ===');
    if (typeof DemoData === 'undefined') {
        console.error('DemoData not available');
        return;
    }
    
    try {
        const data = DemoData.generate();
        console.log('✓ Demo data generated successfully');
        console.log('Data structure:', Object.keys(data));
        console.log('Posts count:', data.posts ? data.posts.length : 0);
        console.log('Connections count:', data.connections ? data.connections.length : 0);
    } catch (error) {
        console.error('✗ Demo data generation failed:', error);
    }
};

// Test component rendering
window.testComponentRendering = function() {
    console.log('\n=== Testing Component Rendering ===');
    
    const components = [
        { name: 'dashboard', instance: window.dashboard },
        { name: 'competitors', instance: window.competitors },
        { name: 'audience', instance: window.audience },
        { name: 'contentAI', instance: window.contentAI },
        { name: 'reports', instance: window.reports }
    ];
    
    components.forEach(comp => {
        if (comp.instance && comp.instance.render) {
            try {
                // Test with empty data
                comp.instance.render({});
                console.log(`✓ ${comp.name} render method works`);
            } catch (error) {
                console.error(`✗ ${comp.name} render failed:`, error);
            }
        } else {
            console.error(`✗ ${comp.name} not available or no render method`);
        }
    });
};

console.log('\n=== Debug Console Ready ===');
console.log('Use the test functions above to diagnose issues.');

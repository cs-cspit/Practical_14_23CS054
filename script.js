// DeployPro Suite - Advanced Deployment & Optimization Platform
// Made by Hitansh Parikh - 23CS054

// Global Variables
let deploymentQueue = [];
let performanceMetrics = {
    pageLoadTime: 2.1,
    firstContentfulPaint: 1.2,
    timeToInteractive: 3.1,
    bundleSize: 1.2
};
let monitoringData = {
    serverUptime: 99.95,
    activeUsers: 1247,
    responseTime: 245,
    errorRate: 0.02
};
let alerts = [];
let events = [];
let isMonitoring = false;

// Chart instances
let deploymentOverviewChart = null;
let performanceChart = null;
let monitoringChart = null;
let cachePerformanceChart = null;

// Initialize application when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    loadSampleData();
    setupEventListeners();
    updateDashboard();
    startSystemMonitoring();
});

// Navigation Functions
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    const targetSection = document.getElementById(sectionId + 'Section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navigation
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.querySelector(`[href="#${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Add event log
    addEvent('navigation', `Navigated to ${sectionId} section`, 'primary');
}

// Chart Initialization
function initializeCharts() {
    // Deployment Overview Chart
    const overviewCtx = document.getElementById('deploymentOverviewChart');
    if (overviewCtx) {
        deploymentOverviewChart = new Chart(overviewCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Successful Deployments',
                    data: [18, 22, 19, 25, 23, 27],
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Failed Deployments',
                    data: [2, 1, 3, 1, 2, 1],
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Deployment Success Rate Over Time'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Performance Chart
    const performanceCtx = document.getElementById('performanceChart');
    if (performanceCtx) {
        performanceChart = new Chart(performanceCtx, {
            type: 'radar',
            data: {
                labels: ['Load Time', 'FCP', 'TTI', 'Bundle Size', 'SEO', 'Accessibility'],
                datasets: [{
                    label: 'Current Performance',
                    data: [85, 90, 75, 80, 95, 88],
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.2)',
                    borderWidth: 2
                }, {
                    label: 'Target Performance',
                    data: [95, 95, 90, 90, 100, 95],
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    borderWidth: 2,
                    borderDash: [5, 5]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Performance Metrics'
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }
    
    // Monitoring Chart
    const monitoringCtx = document.getElementById('monitoringChart');
    if (monitoringCtx) {
        monitoringChart = new Chart(monitoringCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Response Time (ms)',
                    data: [],
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y'
                }, {
                    label: 'Active Users',
                    data: [],
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Real-time System Metrics'
                    }
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Time'
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Response Time (ms)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Active Users'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                }
            }
        });
    }
    
    // Cache Performance Chart
    const cacheCtx = document.getElementById('cachePerformanceChart');
    if (cacheCtx) {
        cachePerformanceChart = new Chart(cacheCtx, {
            type: 'doughnut',
            data: {
                labels: ['Cache Hit', 'Cache Miss', 'Cache Stale'],
                datasets: [{
                    data: [94.2, 4.8, 1.0],
                    backgroundColor: ['#28a745', '#dc3545', '#ffc107'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    title: {
                        display: true,
                        text: 'Cache Performance Distribution'
                    }
                }
            }
        });
    }
}

// Load Sample Data
function loadSampleData() {
    // Sample optimization suggestions
    const suggestions = [
        {
            priority: 'high',
            title: 'Optimize Images',
            description: 'Large images are slowing down page load. Consider using WebP format and lazy loading.'
        },
        {
            priority: 'medium',
            title: 'Enable Code Splitting',
            description: 'Break down large JavaScript bundles into smaller chunks for better loading performance.'
        },
        {
            priority: 'low',
            title: 'Minimize CSS',
            description: 'Remove unused CSS rules and minify stylesheets to reduce bundle size.'
        },
        {
            priority: 'medium',
            title: 'Implement Service Worker',
            description: 'Add offline capabilities and improve caching strategies with service workers.'
        }
    ];
    
    displayOptimizationSuggestions(suggestions);
    
    // Sample alerts
    alerts = [
        {
            type: 'warning',
            title: 'High Memory Usage',
            description: 'Server memory usage is at 78%, consider scaling up',
            timestamp: new Date(Date.now() - 300000).toLocaleTimeString()
        },
        {
            type: 'info',
            title: 'Deployment Complete',
            description: 'Version 2.1.3 successfully deployed to production',
            timestamp: new Date(Date.now() - 7200000).toLocaleTimeString()
        },
        {
            type: 'critical',
            title: 'SSL Certificate Expiring',
            description: 'SSL certificate expires in 30 days',
            timestamp: new Date(Date.now() - 1800000).toLocaleTimeString()
        }
    ];
    
    displayAlerts();
    
    // Sample events
    events = [
        {
            type: 'deployment',
            message: 'Production deployment completed',
            level: 'success',
            timestamp: new Date(Date.now() - 7200000).toLocaleTimeString()
        },
        {
            type: 'monitoring',
            message: 'Performance metrics updated',
            level: 'info',
            timestamp: new Date(Date.now() - 3600000).toLocaleTimeString()
        },
        {
            type: 'security',
            message: 'Security scan completed',
            level: 'success',
            timestamp: new Date(Date.now() - 1800000).toLocaleTimeString()
        }
    ];
    
    displayEvents();
}

// Setup Event Listeners
function setupEventListeners() {
    // Auto-update monitoring data
    setInterval(updateMonitoringMetrics, 5000);
    
    // Build environment change handler
    const buildEnv = document.getElementById('buildEnvironment');
    if (buildEnv) {
        buildEnv.addEventListener('change', function() {
            updateDeploymentTarget();
        });
    }
}

// Build & Deployment Functions
function startBuild() {
    const environment = document.getElementById('buildEnvironment').value;
    const buildType = document.getElementById('buildType').value;
    const target = document.getElementById('deploymentTarget').value;
    
    showToast('Info', `Starting ${buildType} build for ${environment} environment`, 'info');
    
    const buildSteps = [
        'Initializing build environment...',
        'Installing dependencies...',
        'Running tests...',
        'Compiling source code...',
        'Optimizing assets...',
        'Generating build artifacts...',
        'Build completed successfully!'
    ];
    
    simulateBuildProcess(buildSteps);
    addEvent('build', `Started ${buildType} build for ${environment}`, 'info');
}

function simulateBuildProcess(steps) {
    const console = document.getElementById('buildConsole');
    if (!console) return;
    
    // Clear console
    console.innerHTML = '';
    
    let stepIndex = 0;
    const interval = setInterval(() => {
        if (stepIndex < steps.length) {
            const line = document.createElement('div');
            line.className = stepIndex === steps.length - 1 ? 'console-line success' : 'console-line';
            line.textContent = `[${new Date().toLocaleTimeString()}] ${steps[stepIndex]}`;
            console.appendChild(line);
            console.scrollTop = console.scrollHeight;
            stepIndex++;
        } else {
            clearInterval(interval);
            showToast('Success', 'Build completed successfully', 'success');
            updatePipelineStatus();
        }
    }, 800);
}

function showSampleBuild() {
    const sampleSteps = [
        'Initializing build environment...',
        'npm install completed (247 packages)',
        'Running unit tests... 98 tests passed',
        'Webpack compilation started...',
        'Assets optimized - 2.3MB → 1.2MB (-48%)',
        'Build artifacts generated successfully',
        'Build completed in 2m 34s'
    ];
    
    simulateBuildProcess(sampleSteps);
}

function deployToProduction() {
    const environment = document.getElementById('buildEnvironment').value;
    const target = document.getElementById('deploymentTarget').value;
    
    if (environment !== 'production') {
        showToast('Warning', 'Please select production environment for deployment', 'warning');
        return;
    }
    
    showToast('Info', `Deploying to ${target}...`, 'info');
    
    // Simulate deployment process
    setTimeout(() => {
        showToast('Success', 'Deployment completed successfully', 'success');
        updateDeploymentMetrics();
        addEvent('deployment', `Successfully deployed to ${target}`, 'success');
    }, 3000);
}

function validateConfig() {
    const minifyAssets = document.getElementById('minifyAssets').checked;
    const enableCompression = document.getElementById('enableCompression').checked;
    const runTests = document.getElementById('runTests').checked;
    
    let validationMessages = [];
    
    if (!minifyAssets) {
        validationMessages.push('Asset minification is disabled - this may affect performance');
    }
    
    if (!enableCompression) {
        validationMessages.push('Gzip compression is disabled - bundle sizes will be larger');
    }
    
    if (!runTests) {
        validationMessages.push('Tests are disabled - deployment may contain bugs');
    }
    
    if (validationMessages.length === 0) {
        showToast('Success', 'Configuration validated successfully', 'success');
    } else {
        showToast('Warning', `Configuration issues: ${validationMessages.length}`, 'warning');
        console.log('Validation issues:', validationMessages);
    }
    
    addEvent('validation', 'Configuration validation completed', validationMessages.length === 0 ? 'success' : 'warning');
}

function updatePipelineStatus() {
    // Update pipeline stages to show progress
    const stages = document.querySelectorAll('.pipeline-stage');
    stages.forEach((stage, index) => {
        if (index < 3) {
            stage.classList.remove('pending', 'running');
            stage.classList.add('completed');
            const statusIcon = stage.querySelector('.stage-status i');
            statusIcon.className = 'fas fa-check-circle text-success';
        } else if (index === 3) {
            stage.classList.remove('pending');
            stage.classList.add('running');
            const statusIcon = stage.querySelector('.stage-status i');
            statusIcon.className = 'fas fa-spinner fa-spin text-info';
        }
    });
    
    // Complete deployment after a delay
    setTimeout(() => {
        const lastStage = document.querySelector('.pipeline-stage.running');
        if (lastStage) {
            lastStage.classList.remove('running');
            lastStage.classList.add('completed');
            const statusIcon = lastStage.querySelector('.stage-status i');
            statusIcon.className = 'fas fa-check-circle text-success';
        }
    }, 2000);
}

function updateDeploymentTarget() {
    const environment = document.getElementById('buildEnvironment').value;
    const targetSelect = document.getElementById('deploymentTarget');
    
    // Update deployment options based on environment
    if (environment === 'development') {
        targetSelect.innerHTML = `
            <option value="local">Local Server</option>
            <option value="docker">Docker Container</option>
        `;
    } else if (environment === 'staging') {
        targetSelect.innerHTML = `
            <option value="aws">AWS EC2</option>
            <option value="azure">Azure App Service</option>
            <option value="docker">Docker Container</option>
        `;
    } else {
        targetSelect.innerHTML = `
            <option value="aws">AWS EC2</option>
            <option value="azure">Azure App Service</option>
            <option value="gcp">Google Cloud Platform</option>
            <option value="docker">Docker Container</option>
        `;
    }
}

// Performance Optimization Functions
function analyzePerformance() {
    showToast('Info', 'Analyzing performance metrics...', 'info');
    
    // Simulate performance analysis
    setTimeout(() => {
        // Update performance metrics with random improvements
        performanceMetrics.pageLoadTime = (parseFloat(performanceMetrics.pageLoadTime) - 0.1 - Math.random() * 0.3).toFixed(1);
        performanceMetrics.firstContentfulPaint = (parseFloat(performanceMetrics.firstContentfulPaint) - 0.05 - Math.random() * 0.2).toFixed(1);
        performanceMetrics.timeToInteractive = (parseFloat(performanceMetrics.timeToInteractive) - 0.1 - Math.random() * 0.4).toFixed(1);
        performanceMetrics.bundleSize = (parseFloat(performanceMetrics.bundleSize) - 0.05 - Math.random() * 0.2).toFixed(1);
        
        updatePerformanceDisplay();
        showToast('Success', 'Performance analysis completed', 'success');
        addEvent('performance', 'Performance analysis completed', 'success');
    }, 2000);
}

function optimizeAssets() {
    showToast('Info', 'Optimizing assets...', 'info');
    
    const optimizations = [
        'Compressing images...',
        'Minifying CSS files...',
        'Minifying JavaScript files...',
        'Optimizing fonts...',
        'Generating WebP images...'
    ];
    
    let index = 0;
    const interval = setInterval(() => {
        if (index < optimizations.length) {
            console.log(optimizations[index]);
            index++;
        } else {
            clearInterval(interval);
            showToast('Success', 'Asset optimization completed - 35% size reduction', 'success');
            updateAssetOptimizationProgress();
            addEvent('optimization', 'Asset optimization completed', 'success');
        }
    }, 500);
}

function generateLighthouseReport() {
    showToast('Info', 'Generating Lighthouse performance report...', 'info');
    
    // Simulate Lighthouse analysis
    setTimeout(() => {
        const report = {
            performance: 92,
            accessibility: 88,
            bestPractices: 95,
            seo: 97,
            pwa: 85
        };
        
        showToast('Success', `Lighthouse Report: Performance ${report.performance}/100`, 'success');
        
        // Update performance chart with Lighthouse data
        if (performanceChart) {
            performanceChart.data.datasets[0].data = [
                report.performance,
                report.accessibility,
                85, // TTI score
                80, // Bundle size score
                report.seo,
                report.accessibility
            ];
            performanceChart.update();
        }
        
        addEvent('lighthouse', 'Lighthouse report generated', 'info');
    }, 3000);
}

function enableLazyLoading() {
    showToast('Info', 'Implementing lazy loading...', 'info');
    
    setTimeout(() => {
        // Simulate lazy loading implementation
        const improvement = (Math.random() * 20 + 15).toFixed(1);
        showToast('Success', `Lazy loading enabled - ${improvement}% faster initial load`, 'success');
        addEvent('optimization', 'Lazy loading implemented', 'success');
    }, 1500);
}

function applySplitting() {
    const routeSplitting = document.getElementById('routeBasedSplitting').checked;
    const componentSplitting = document.getElementById('componentSplitting').checked;
    const vendorSplitting = document.getElementById('vendorSplitting').checked;
    
    let splitTypes = [];
    if (routeSplitting) splitTypes.push('route-based');
    if (componentSplitting) splitTypes.push('component-level');
    if (vendorSplitting) splitTypes.push('vendor');
    
    showToast('Info', `Applying ${splitTypes.join(', ')} code splitting...`, 'info');
    
    setTimeout(() => {
        // Simulate bundle size reduction
        const reduction = Math.floor(Math.random() * 30 + 20);
        showToast('Success', `Code splitting applied - ${reduction}% bundle size reduction`, 'success');
        
        // Update bundle analysis
        document.querySelector('.analysis-item .analysis-value').textContent = '320KB';
        
        addEvent('splitting', 'Code splitting applied', 'success');
    }, 2000);
}

function compressImages() {
    showToast('Info', 'Compressing images...', 'info');
    
    setTimeout(() => {
        const savings = (Math.random() * 3 + 1).toFixed(1);
        showToast('Success', `Image compression completed - ${savings}MB saved`, 'success');
        
        // Update progress bar
        const progressBar = document.querySelector('.optimization-item .progress-bar');
        if (progressBar) {
            progressBar.style.width = '95%';
            progressBar.classList.remove('bg-success');
            progressBar.classList.add('bg-info');
        }
        
        addEvent('compression', 'Image compression completed', 'success');
    }, 1500);
}

function minifyCSS() {
    showToast('Info', 'Minifying CSS files...', 'info');
    
    setTimeout(() => {
        const savings = Math.floor(Math.random() * 100 + 50);
        showToast('Success', `CSS minification completed - ${savings}KB saved`, 'success');
        addEvent('minification', 'CSS minification completed', 'success');
    }, 1000);
}

function minifyJS() {
    showToast('Info', 'Minifying JavaScript files...', 'info');
    
    setTimeout(() => {
        const savings = Math.floor(Math.random() * 500 + 400);
        showToast('Success', `JavaScript minification completed - ${savings}KB saved`, 'success');
        addEvent('minification', 'JavaScript minification completed', 'success');
    }, 1200);
}

function updatePerformanceDisplay() {
    const elements = {
        pageLoadTime: document.getElementById('pageLoadTime'),
        firstContentfulPaint: document.getElementById('firstContentfulPaint'),
        timeToInteractive: document.getElementById('timeToInteractive'),
        bundleSize: document.getElementById('bundleSize')
    };
    
    if (elements.pageLoadTime) elements.pageLoadTime.textContent = performanceMetrics.pageLoadTime + 's';
    if (elements.firstContentfulPaint) elements.firstContentfulPaint.textContent = performanceMetrics.firstContentfulPaint + 's';
    if (elements.timeToInteractive) elements.timeToInteractive.textContent = performanceMetrics.timeToInteractive + 's';
    if (elements.bundleSize) elements.bundleSize.textContent = performanceMetrics.bundleSize + 'MB';
}

function displayOptimizationSuggestions(suggestions) {
    const container = document.getElementById('optimizationSuggestions');
    if (!container) return;
    
    container.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item ${suggestion.priority}-priority">
            <div class="suggestion-title">${suggestion.title}</div>
            <div class="suggestion-description">${suggestion.description}</div>
            <div class="mt-2">
                <span class="badge bg-${suggestion.priority === 'high' ? 'danger' : suggestion.priority === 'medium' ? 'warning' : 'success'}">
                    ${suggestion.priority.toUpperCase()} PRIORITY
                </span>
            </div>
        </div>
    `).join('');
}

function updateAssetOptimizationProgress() {
    const progressBars = document.querySelectorAll('.optimization-item .progress-bar');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            const newWidth = Math.min(100, parseInt(bar.style.width) + Math.random() * 10 + 5);
            bar.style.width = newWidth + '%';
        }, index * 300);
    });
}

// Monitoring Functions
function startMonitoring() {
    if (isMonitoring) return;
    
    isMonitoring = true;
    showToast('Info', 'System monitoring started', 'info');
    
    // Start collecting monitoring data
    const monitoringInterval = setInterval(() => {
        if (!isMonitoring) {
            clearInterval(monitoringInterval);
            return;
        }
        
        updateMonitoringData();
    }, 2000);
    
    addEvent('monitoring', 'System monitoring started', 'info');
}

function stopMonitoring() {
    isMonitoring = false;
    showToast('Info', 'System monitoring stopped', 'warning');
    addEvent('monitoring', 'System monitoring stopped', 'warning');
}

function updateMonitoringData() {
    // Simulate real-time data
    monitoringData.responseTime = Math.floor(200 + Math.random() * 100);
    monitoringData.activeUsers = Math.floor(1200 + Math.random() * 100);
    monitoringData.errorRate = (Math.random() * 0.05).toFixed(3);
    
    updateMonitoringDisplay();
    updateMonitoringChart();
}

function updateMonitoringDisplay() {
    const elements = {
        serverUptime: document.getElementById('serverUptime'),
        activeUsers: document.getElementById('activeUsers'),
        responseTime: document.getElementById('responseTime'),
        errorRate: document.getElementById('errorRate')
    };
    
    if (elements.serverUptime) elements.serverUptime.textContent = monitoringData.serverUptime + '%';
    if (elements.activeUsers) elements.activeUsers.textContent = monitoringData.activeUsers.toLocaleString();
    if (elements.responseTime) elements.responseTime.textContent = monitoringData.responseTime + 'ms';
    if (elements.errorRate) elements.errorRate.textContent = monitoringData.errorRate + '%';
}

function updateMonitoringChart() {
    if (!monitoringChart) return;
    
    const currentTime = new Date().toLocaleTimeString();
    
    // Add new data point
    monitoringChart.data.labels.push(currentTime);
    monitoringChart.data.datasets[0].data.push(monitoringData.responseTime);
    monitoringChart.data.datasets[1].data.push(monitoringData.activeUsers);
    
    // Keep only last 20 data points
    if (monitoringChart.data.labels.length > 20) {
        monitoringChart.data.labels.shift();
        monitoringChart.data.datasets[0].data.shift();
        monitoringChart.data.datasets[1].data.shift();
    }
    
    monitoringChart.update('none');
}

function updateMonitoringMetrics() {
    // Simulate gradual changes in metrics
    monitoringData.serverUptime = Math.min(100, monitoringData.serverUptime + (Math.random() - 0.5) * 0.01);
    monitoringData.activeUsers += Math.floor((Math.random() - 0.5) * 20);
    monitoringData.responseTime += Math.floor((Math.random() - 0.5) * 10);
    monitoringData.errorRate = Math.max(0, monitoringData.errorRate + (Math.random() - 0.5) * 0.001);
    
    updateMonitoringDisplay();
}

function exportMetrics() {
    const metricsData = {
        timestamp: new Date().toISOString(),
        performance: performanceMetrics,
        monitoring: monitoringData,
        alerts: alerts,
        events: events
    };
    
    downloadFile('system-metrics.json', JSON.stringify(metricsData, null, 2));
    showToast('Success', 'Metrics data exported', 'success');
    addEvent('export', 'System metrics exported', 'info');
}

function resetMetrics() {
    if (confirm('Reset all monitoring data?')) {
        // Reset monitoring chart
        if (monitoringChart) {
            monitoringChart.data.labels = [];
            monitoringChart.data.datasets[0].data = [];
            monitoringChart.data.datasets[1].data = [];
            monitoringChart.update();
        }
        
        // Reset metrics to defaults
        monitoringData = {
            serverUptime: 99.95,
            activeUsers: 1247,
            responseTime: 245,
            errorRate: 0.02
        };
        
        updateMonitoringDisplay();
        showToast('Info', 'Monitoring data reset', 'info');
        addEvent('monitoring', 'Monitoring data reset', 'warning');
    }
}

function displayAlerts() {
    const container = document.getElementById('alertsPanel');
    if (!container) return;
    
    if (alerts.length === 0) {
        container.innerHTML = `
            <div class="text-center text-muted">
                <i class="fas fa-bell-slash fa-2x mb-2"></i>
                <p>No active alerts</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = alerts.map(alert => `
        <div class="alert-item ${alert.type}">
            <div class="alert-title">${alert.title}</div>
            <div class="alert-description">${alert.description}</div>
            <div class="alert-timestamp">${alert.timestamp}</div>
        </div>
    `).join('');
}

function displayEvents() {
    const container = document.getElementById('eventsLog');
    if (!container) return;
    
    container.innerHTML = events.map(event => `
        <div class="event-item">
            <div class="event-icon bg-${event.level}">
                <i class="fas fa-${getEventIcon(event.type)}"></i>
            </div>
            <div class="event-info">
                <h6>${event.message}</h6>
                <p>${event.timestamp}</p>
            </div>
        </div>
    `).join('');
}

function getEventIcon(type) {
    const icons = {
        deployment: 'rocket',
        monitoring: 'chart-line',
        security: 'shield-alt',
        performance: 'tachometer-alt',
        build: 'hammer',
        optimization: 'magic',
        navigation: 'compass',
        validation: 'check',
        export: 'download'
    };
    return icons[type] || 'info-circle';
}

function addEvent(type, message, level) {
    const event = {
        type: type,
        message: message,
        level: level,
        timestamp: new Date().toLocaleTimeString()
    };
    
    events.unshift(event);
    
    // Keep only last 20 events
    if (events.length > 20) {
        events = events.slice(0, 20);
    }
    
    displayEvents();
}

// CDN & Caching Functions
function configureCDN() {
    const provider = document.getElementById('cdnProvider').value;
    const strategy = document.getElementById('cacheStrategy').value;
    
    showToast('Info', `Configuring ${provider} CDN with ${strategy} caching...`, 'info');
    
    setTimeout(() => {
        showToast('Success', 'CDN configuration updated successfully', 'success');
        addEvent('cdn', `CDN configured with ${provider}`, 'success');
    }, 2000);
}

function purgeCache() {
    showToast('Warning', 'Purging CDN cache...', 'warning');
    
    setTimeout(() => {
        showToast('Success', 'CDN cache purged successfully', 'success');
        
        // Update cache performance chart
        if (cachePerformanceChart) {
            cachePerformanceChart.data.datasets[0].data = [0, 100, 0]; // Temporary reset
            cachePerformanceChart.update();
            
            // Gradually restore cache hit rate
            setTimeout(() => {
                cachePerformanceChart.data.datasets[0].data = [85.3, 12.7, 2.0];
                cachePerformanceChart.update();
            }, 3000);
        }
        
        addEvent('cdn', 'CDN cache purged', 'warning');
    }, 1500);
}

function testCDN() {
    showToast('Info', 'Testing CDN performance...', 'info');
    
    setTimeout(() => {
        const latency = Math.floor(Math.random() * 50 + 20);
        const hitRate = (Math.random() * 5 + 90).toFixed(1);
        
        showToast('Success', `CDN test complete - ${latency}ms latency, ${hitRate}% hit rate`, 'success');
        addEvent('cdn', 'CDN performance test completed', 'info');
    }, 2500);
}

// Service Worker Functions
function updateServiceWorker() {
    showToast('Info', 'Updating service worker...', 'info');
    
    setTimeout(() => {
        showToast('Success', 'Service worker updated successfully', 'success');
        
        // Update service worker status
        const statusItems = document.querySelectorAll('.status-item .status-value');
        if (statusItems.length > 3) {
            statusItems[3].textContent = 'Just now';
        }
        
        addEvent('service-worker', 'Service worker updated', 'success');
    }, 1500);
}

function clearSWCache() {
    showToast('Warning', 'Clearing service worker cache...', 'warning');
    
    setTimeout(() => {
        showToast('Success', 'Service worker cache cleared', 'success');
        
        // Update cache size
        const statusItems = document.querySelectorAll('.status-item .status-value');
        if (statusItems.length > 1) {
            statusItems[1].textContent = '2.1MB';
        }
        
        addEvent('service-worker', 'Service worker cache cleared', 'warning');
    }, 1000);
}

function testOfflineMode() {
    showToast('Info', 'Testing offline functionality...', 'info');
    
    setTimeout(() => {
        const offlineSupport = document.getElementById('offlineSupport').checked;
        
        if (offlineSupport) {
            showToast('Success', 'Offline mode working correctly', 'success');
        } else {
            showToast('Warning', 'Offline support is disabled', 'warning');
        }
        
        addEvent('service-worker', 'Offline mode test completed', offlineSupport ? 'success' : 'warning');
    }, 2000);
}

// Security Functions
function renewSSL() {
    showToast('Info', 'Renewing SSL certificate...', 'info');
    
    setTimeout(() => {
        showToast('Success', 'SSL certificate renewed successfully', 'success');
        
        // Update SSL info
        const sslInfo = document.querySelector('.ssl-info p');
        if (sslInfo) {
            const nextYear = new Date();
            nextYear.setFullYear(nextYear.getFullYear() + 1);
            sslInfo.textContent = `Valid until: ${nextYear.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`;
        }
        
        addEvent('security', 'SSL certificate renewed', 'success');
    }, 3000);
}

function testSSL() {
    showToast('Info', 'Testing SSL configuration...', 'info');
    
    setTimeout(() => {
        const testResults = {
            grade: 'A+',
            protocol: 'TLS 1.3',
            cipher: 'ECDHE-RSA-AES256-GCM-SHA384',
            issues: 0
        };
        
        showToast('Success', `SSL test complete - Grade: ${testResults.grade}`, 'success');
        addEvent('security', 'SSL configuration test completed', 'success');
    }, 2500);
}

function configureAccess() {
    showToast('Info', 'Configuring access control rules...', 'info');
    
    setTimeout(() => {
        showToast('Success', 'Access control rules updated', 'success');
        addEvent('security', 'Access control configured', 'info');
    }, 1500);
}

function runSecurityScan() {
    showToast('Info', 'Running comprehensive security scan...', 'info');
    
    setTimeout(() => {
        const vulnerabilities = Math.floor(Math.random() * 3);
        
        if (vulnerabilities === 0) {
            showToast('Success', 'Security scan complete - No vulnerabilities found', 'success');
        } else {
            showToast('Warning', `Security scan complete - ${vulnerabilities} minor issues found`, 'warning');
        }
        
        addEvent('security', 'Security scan completed', vulnerabilities === 0 ? 'success' : 'warning');
    }, 4000);
}

// Quick Action Functions
function quickDeploy() {
    showToast('Info', 'Starting quick deployment...', 'info');
    
    setTimeout(() => {
        showToast('Success', 'Quick deployment completed successfully', 'success');
        updateDeploymentMetrics();
        addEvent('deployment', 'Quick deployment completed', 'success');
    }, 2000);
}

function optimizePerformance() {
    showSection('performance-optimization');
    analyzePerformance();
}

function monitorSystem() {
    showSection('monitoring');
    if (!isMonitoring) {
        startMonitoring();
    }
}

// Sidebar Tool Functions
function quickHealthCheck() {
    showToast('Info', 'Running system health check...', 'info');
    
    setTimeout(() => {
        const issues = Math.floor(Math.random() * 2);
        
        if (issues === 0) {
            showToast('Success', 'System health check passed', 'success');
        } else {
            showToast('Warning', 'Health check found minor issues', 'warning');
        }
        
        addEvent('health', 'System health check completed', issues === 0 ? 'success' : 'warning');
    }, 2500);
}

function rollbackDeployment() {
    if (confirm('Are you sure you want to rollback to the previous version?')) {
        showToast('Warning', 'Rolling back deployment...', 'warning');
        
        setTimeout(() => {
            showToast('Success', 'Rollback completed successfully', 'success');
            addEvent('deployment', 'Deployment rolled back', 'warning');
        }, 3000);
    }
}

function scalingControls() {
    showToast('Info', 'Opening auto-scaling controls...', 'info');
    
    const scalingOptions = [
        'CPU threshold: 70%',
        'Memory threshold: 80%', 
        'Min instances: 2',
        'Max instances: 10'
    ];
    
    setTimeout(() => {
        showToast('Info', 'Auto-scaling configuration: ' + scalingOptions[0], 'info');
        addEvent('scaling', 'Auto-scaling controls accessed', 'info');
    }, 1000);
}

function backupData() {
    showToast('Info', 'Starting data backup...', 'info');
    
    setTimeout(() => {
        const backupSize = Math.floor(Math.random() * 500 + 100);
        showToast('Success', `Data backup completed - ${backupSize}MB backed up`, 'success');
        addEvent('backup', 'Data backup completed', 'success');
    }, 3000);
}

function viewLogs() {
    showToast('Info', 'Fetching system logs...', 'info');
    
    setTimeout(() => {
        showToast('Info', 'System logs ready for viewing', 'info');
        addEvent('logs', 'System logs accessed', 'info');
    }, 1500);
}

// Dashboard Update Functions
function updateDashboard() {
    updateDeploymentMetrics();
    updatePerformanceDisplay();
    updateMonitoringDisplay();
    displayAlerts();
    displayEvents();
}

function updateDeploymentMetrics() {
    // Update deployment success count
    const successElement = document.getElementById('successfulDeployments');
    if (successElement) {
        const current = parseInt(successElement.textContent);
        successElement.textContent = current + 1;
    }
    
    // Update deployment status
    const deployStatus = document.getElementById('deployStatus');
    if (deployStatus) {
        deployStatus.innerHTML = '<i class="fas fa-check-circle me-1"></i>Recently Deployed';
        deployStatus.className = 'badge bg-info';
        
        setTimeout(() => {
            deployStatus.innerHTML = '<i class="fas fa-check-circle me-1"></i>Production Ready';
            deployStatus.className = 'badge bg-success';
        }, 5000);
    }
}

function startSystemMonitoring() {
    // Start background monitoring
    setInterval(() => {
        if (!isMonitoring) {
            updateMonitoringMetrics();
        }
    }, 10000);
}

// Utility Functions
function downloadFile(filename, content) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function showToast(title, message, type) {
    const toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) return;
    
    const toastId = 'toast-' + Date.now();
    const bgClass = type === 'success' ? 'bg-success' : 
                   type === 'danger' ? 'bg-danger' : 
                   type === 'warning' ? 'bg-warning' : 'bg-info';
    
    const toastHTML = `
        <div id="${toastId}" class="toast" role="alert">
            <div class="toast-header ${bgClass} text-white">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 
                                  type === 'danger' ? 'exclamation-triangle' : 
                                  type === 'warning' ? 'exclamation' : 'info-circle'} me-2"></i>
                <strong class="me-auto">${title}</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // Remove toast element after it's hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

// Error Handling
window.addEventListener('error', function(event) {
    console.error('Global Error:', event.error);
    addEvent('error', 'Global error caught', 'danger');
});

window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled Promise Rejection:', event.reason);
    addEvent('error', 'Unhandled promise rejection', 'danger');
});

// Initialize tooltips and other Bootstrap components
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize Bootstrap popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
});

// Export functions for global access
window.DeployProSuite = {
    showSection,
    startBuild,
    deployToProduction,
    analyzePerformance,
    startMonitoring,
    configureCDN,
    renewSSL,
    quickDeploy
};
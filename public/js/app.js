// Decision Maker Pro - Main Application JavaScript

// Global state
const AppState = {
  currentUser: null,
  currentDecision: null,
  currentModel: null,
  collaborationSession: null,
  notifications: []
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Decision Maker Pro loaded');
  
  // Initialize features
  initializeNotifications();
  initializeAutoSave();
  initializeKeyboardShortcuts();
  initializeTooltips();
  initializeCharts();
  
  // Check if user is logged in
  checkUserSession();
  
  // Initialize page-specific features
  const page = document.body.dataset.page;
  if (page) {
    initializePage(page);
  }
});

// ==================== Core Functions ====================

function initializePage(page) {
  switch(page) {
    case 'home':
      initializeHomePage();
      break;
    case 'models':
      initializeModelsPage();
      break;
    case 'model-detail':
      initializeModelDetail();
      break;
    case 'dashboard':
      initializeDashboard();
      break;
    case 'quick-start':
      initializeQuickStart();
      break;
  }
}

// ==================== User Session ====================

function checkUserSession() {
  const userMeta = document.querySelector('meta[name="user-id"]');
  if (userMeta) {
    AppState.currentUser = {
      id: userMeta.content,
      name: document.querySelector('meta[name="user-name"]')?.content
    };
  }
}

// ==================== Notifications ====================

function initializeNotifications() {
  // WebSocket connection for real-time notifications
  if (AppState.currentUser) {
    // Connect to notification service
    // const socket = io();
    // socket.on('notification', showNotification);
  }
}

function showNotification(message, type = 'info', duration = 5000) {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-icon">
      ${getNotificationIcon(type)}
    </div>
    <div class="notification-content">
      <p>${message}</p>
    </div>
    <button class="notification-close" onclick="this.parentElement.remove()">×</button>
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove after duration
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, duration);
}

function getNotificationIcon(type) {
  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️'
  };
  return icons[type] || icons.info;
}

// ==================== Auto Save ====================

let autoSaveTimer;

function initializeAutoSave() {
  const forms = document.querySelectorAll('[data-autosave="true"]');
  
  forms.forEach(form => {
    form.addEventListener('input', () => {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = setTimeout(() => saveFormData(form), 2000);
    });
    
    // Load saved data on page load
    loadFormData(form);
  });
}

function saveFormData(form) {
  const formData = new FormData(form);
  const data = {};
  
  for (let [key, value] of formData.entries()) {
    if (data[key]) {
      if (!Array.isArray(data[key])) {
        data[key] = [data[key]];
      }
      data[key].push(value);
    } else {
      data[key] = value;
    }
  }
  
  const storageKey = `draft-${form.id || 'form'}`;
  localStorage.setItem(storageKey, JSON.stringify(data));
  
  // Show subtle save indicator
  const indicator = document.createElement('span');
  indicator.className = 'save-indicator';
  indicator.textContent = 'Saved';
  indicator.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #10b981; color: white; padding: 8px 16px; border-radius: 8px; font-size: 14px;';
  document.body.appendChild(indicator);
  
  setTimeout(() => indicator.remove(), 2000);
}

function loadFormData(form) {
  const storageKey = `draft-${form.id || 'form'}`;
  const savedData = localStorage.getItem(storageKey);
  
  if (savedData) {
    const data = JSON.parse(savedData);
    
    Object.keys(data).forEach(key => {
      const input = form.querySelector(`[name="${key}"]`);
      if (input) {
        if (input.type === 'checkbox' || input.type === 'radio') {
          input.checked = data[key] === input.value;
        } else {
          input.value = data[key];
        }
      }
    });
  }
}

// ==================== Keyboard Shortcuts ====================

function initializeKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      const activeForm = document.querySelector('form:focus-within');
      if (activeForm) {
        saveFormData(activeForm);
      }
    }
    
    // Ctrl/Cmd + K for quick search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openQuickSearch();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
      closeActiveModal();
    }
  });
}

// ==================== Quick Search ====================

function openQuickSearch() {
  const modal = document.createElement('div');
  modal.className = 'quick-search-modal';
  modal.innerHTML = `
    <div class="quick-search-content">
      <input type="text" id="quick-search-input" placeholder="Search models, decisions, or help..." autofocus>
      <div id="quick-search-results"></div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  const input = document.getElementById('quick-search-input');
  input.addEventListener('input', debounce(performQuickSearch, 300));
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

function performQuickSearch(e) {
  const query = e.target.value;
  const resultsDiv = document.getElementById('quick-search-results');
  
  if (query.length < 2) {
    resultsDiv.innerHTML = '';
    return;
  }
  
  // Simulate search results
  resultsDiv.innerHTML = `
    <div class="search-result">
      <span class="search-icon">📊</span>
      <span>SWOT Analysis</span>
    </div>
    <div class="search-result">
      <span class="search-icon">⚡</span>
      <span>Eisenhower Matrix</span>
    </div>
    <div class="search-result">
      <span class="search-icon">📝</span>
      <span>Recent Decision: Project Planning</span>
    </div>
  `;
}

// ==================== Charts & Visualizations ====================

function initializeCharts() {
  // Initialize Chart.js charts
  const chartElements = document.querySelectorAll('[data-chart]');
  
  chartElements.forEach(element => {
    const chartType = element.dataset.chart;
    const chartData = JSON.parse(element.dataset.chartData || '{}');
    
    if (window.Chart) {
      createChart(element, chartType, chartData);
    }
  });
}

function createChart(element, type, data) {
  const ctx = element.getContext('2d');
  
  const config = {
    type: type,
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: type !== 'bar'
        }
      }
    }
  };
  
  new Chart(ctx, config);
}

// ==================== Decision Analysis ====================

async function analyzeDecision(modelId) {
  const form = document.getElementById(`model-form-${modelId}`);
  if (!form) return;
  
  const formData = new FormData(form);
  const inputs = {};
  
  for (let [key, value] of formData.entries()) {
    if (inputs[key]) {
      if (!Array.isArray(inputs[key])) {
        inputs[key] = [inputs[key]];
      }
      inputs[key].push(value);
    } else {
      inputs[key] = value;
    }
  }
  
  // Show loading state
  showLoadingState(`results-${modelId}`);
  
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ modelId, inputs })
    });
    
    const data = await response.json();
    displayAnalysisResults(modelId, data);
    
    // Generate visualization
    generateVisualization(modelId, data);
    
  } catch (error) {
    showNotification('Analysis failed. Please try again.', 'error');
    console.error('Analysis error:', error);
  }
}

function displayAnalysisResults(modelId, data) {
  const resultsDiv = document.getElementById(`results-${modelId}`);
  if (!resultsDiv) return;
  
  resultsDiv.classList.remove('hidden');
  resultsDiv.innerHTML = `
    <h3 class="text-xl font-semibold mb-4">Analysis Results</h3>
    <div class="results-content">
      <div class="result-section">
        <h4 class="font-semibold">Summary</h4>
        <p>${data.analysis.summary}</p>
      </div>
      <div class="result-section">
        <h4 class="font-semibold">Key Insights</h4>
        <ul class="list-disc list-inside">
          ${data.analysis.insights.map(i => `<li>${i}</li>`).join('')}
        </ul>
      </div>
      <div class="result-section">
        <h4 class="font-semibold">Recommendations</h4>
        <ul class="list-disc list-inside">
          ${data.analysis.recommendations.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
      <div class="result-actions">
        <button onclick="saveDecision('${modelId}')" class="btn btn-primary">Save Decision</button>
        <button onclick="exportResults('${modelId}')" class="btn btn-secondary">Export</button>
        <button onclick="shareResults('${modelId}')" class="btn btn-secondary">Share</button>
      </div>
    </div>
  `;
}

function generateVisualization(modelId, data) {
  const vizDiv = document.getElementById(`visualization-${modelId}`);
  if (!vizDiv) return;
  
  vizDiv.classList.remove('hidden');
  
  // Generate appropriate visualization based on model type
  const modelType = data.model?.structure || 'default';
  
  switch(modelType) {
    case 'matrix-2x2':
      createMatrixVisualization(vizDiv, data);
      break;
    case 'wheel':
      createWheelVisualization(vizDiv, data);
      break;
    case 'timeline':
      createTimelineVisualization(vizDiv, data);
      break;
    default:
      createDefaultVisualization(vizDiv, data);
  }
}

// ==================== Helper Functions ====================

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function showLoadingState(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.innerHTML = '<div class="skeleton">Loading...</div>';
  }
}

function closeActiveModal() {
  const modal = document.querySelector('.modal:not(.hidden), .quick-search-modal');
  if (modal) {
    modal.remove();
  }
}

function initializeTooltips() {
  // Initialize tooltips for elements with data-tooltip
  const tooltipElements = document.querySelectorAll('[data-tooltip]');
  
  tooltipElements.forEach(element => {
    element.addEventListener('mouseenter', showTooltip);
    element.addEventListener('mouseleave', hideTooltip);
  });
}

function showTooltip(e) {
  const text = e.target.dataset.tooltip;
  const tooltip = document.createElement('div');
  tooltip.className = 'tooltip';
  tooltip.textContent = text;
  tooltip.style.cssText = `
    position: absolute;
    background: rgba(0,0,0,0.8);
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    z-index: 10000;
    pointer-events: none;
  `;
  
  document.body.appendChild(tooltip);
  
  const rect = e.target.getBoundingClientRect();
  tooltip.style.left = rect.left + 'px';
  tooltip.style.top = (rect.top - tooltip.offsetHeight - 5) + 'px';
  
  e.target._tooltip = tooltip;
}

function hideTooltip(e) {
  if (e.target._tooltip) {
    e.target._tooltip.remove();
    delete e.target._tooltip;
  }
}

// ==================== Export Functions ====================

function exportResults(modelId) {
  const results = document.getElementById(`results-${modelId}`);
  if (!results) return;
  
  const content = results.innerHTML;
  const blob = new Blob([content], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `decision-${modelId}-${Date.now()}.html`;
  a.click();
  
  URL.revokeObjectURL(url);
  showNotification('Results exported successfully', 'success');
}

function shareResults(modelId) {
  // Implementation for sharing results
  showNotification('Sharing feature coming soon!', 'info');
}

function saveDecision(modelId) {
  if (!AppState.currentUser) {
    window.location.href = '/login';
    return;
  }
  
  // Save decision logic
  showNotification('Decision saved!', 'success');
}

// ==================== Page-Specific Initializations ====================

function initializeHomePage() {
  // Animate hero section
  const hero = document.querySelector('.hero-section');
  if (hero) {
    hero.style.opacity = '0';
    hero.style.transform = 'translateY(20px)';
    setTimeout(() => {
      hero.style.transition = 'all 0.8s ease';
      hero.style.opacity = '1';
      hero.style.transform = 'translateY(0)';
    }, 100);
  }
}

function initializeModelsPage() {
  // Filter functionality
  const filterButtons = document.querySelectorAll('[data-filter]');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const filter = e.target.dataset.filter;
      filterModels(filter);
    });
  });
}

function filterModels(category) {
  const models = document.querySelectorAll('.model-card');
  
  models.forEach(model => {
    if (category === 'all' || model.dataset.category === category) {
      model.style.display = 'block';
    } else {
      model.style.display = 'none';
    }
  });
}

function initializeDashboard() {
  // Load dashboard analytics
  loadDashboardAnalytics();
}

async function loadDashboardAnalytics() {
  try {
    const response = await fetch('/api/analytics/dashboard');
    const data = await response.json();
    
    // Update dashboard metrics
    updateDashboardMetrics(data);
    
  } catch (error) {
    console.error('Failed to load analytics:', error);
  }
}

function updateDashboardMetrics(data) {
  Object.keys(data.metrics || {}).forEach(key => {
    const element = document.getElementById(`metric-${key}`);
    if (element) {
      element.textContent = data.metrics[key];
    }
  });
}

// Make functions available globally
window.analyzeDecision = analyzeDecision;
window.saveDecision = saveDecision;
window.exportResults = exportResults;
window.shareResults = shareResults;
window.showNotification = showNotification;
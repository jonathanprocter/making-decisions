#!/usr/bin/env node

/**
 * Application Test Script
 * Verifies all components are working correctly
 */

const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const http = require('http');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

// Test results
let passedTests = 0;
let failedTests = 0;
const testResults = [];

// Helper function to log test results
function logTest(name, passed, message = '') {
  if (passed) {
    console.log(`${colors.green}✅ ${name}${colors.reset}`);
    passedTests++;
  } else {
    console.log(`${colors.red}❌ ${name}${colors.reset}`);
    if (message) console.log(`   ${colors.yellow}${message}${colors.reset}`);
    failedTests++;
  }
  testResults.push({ name, passed, message });
}

// Test 1: Check required files exist
function testRequiredFiles() {
  console.log(`\n${colors.blue}📁 Testing Required Files...${colors.reset}`);
  
  const requiredFiles = [
    'server.js',
    'package.json',
    '.env',
    '.env.example',
    '.replit',
    'replit.nix',
    'database.db',
    'models/all-models.js',
    'views/layout.ejs',
    'views/index.ejs',
    'views/models.ejs',
    'views/model-detail.ejs',
    'views/quick-start.ejs',
    'views/login.ejs',
    'views/register.ejs',
    'views/dashboard.ejs',
    'views/404.ejs',
    'views/error.ejs',
    'public/css/styles.css',
    'public/js/app.js',
    'public/images/favicon.svg',
    'public/images/logo.svg',
    'scripts/init-db.js',
    'scripts/seed-data.js'
  ];
  
  requiredFiles.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    const exists = fs.existsSync(filePath);
    logTest(`File: ${file}`, exists, exists ? '' : 'File not found');
  });
}

// Test 2: Check database structure
function testDatabase() {
  console.log(`\n${colors.blue}🗄️  Testing Database...${colors.reset}`);
  
  const dbPath = path.join(__dirname, '..', 'database.db');
  
  if (!fs.existsSync(dbPath)) {
    logTest('Database exists', false, 'Database file not found');
    return;
  }
  
  const db = new sqlite3.Database(dbPath);
  
  // Check tables
  const requiredTables = [
    'users',
    'decisions',
    'sessions',
    'decision_history',
    'decision_templates',
    'analytics'
  ];
  
  db.all(
    "SELECT name FROM sqlite_master WHERE type='table'",
    (err, tables) => {
      if (err) {
        logTest('Database connection', false, err.message);
        return;
      }
      
      const tableNames = tables.map(t => t.name);
      requiredTables.forEach(table => {
        const exists = tableNames.includes(table);
        logTest(`Table: ${table}`, exists, exists ? '' : 'Table not found');
      });
      
      db.close();
    }
  );
}

// Test 3: Check Node.js dependencies
function testDependencies() {
  console.log(`\n${colors.blue}📦 Testing Dependencies...${colors.reset}`);
  
  const packageJson = require('../package.json');
  const requiredDeps = Object.keys(packageJson.dependencies || {});
  
  requiredDeps.forEach(dep => {
    try {
      require.resolve(dep);
      logTest(`Dependency: ${dep}`, true);
    } catch (e) {
      logTest(`Dependency: ${dep}`, false, 'Module not installed');
    }
  });
}

// Test 4: Check models
function testModels() {
  console.log(`\n${colors.blue}🎯 Testing Decision Models...${colors.reset}`);
  
  try {
    const models = require('../models/all-models.js');
    const modelCount = models.DECISION_MODELS ? models.DECISION_MODELS.length : 0;
    
    logTest('Models module loads', true);
    logTest(`All 50 models present`, modelCount === 50, `Found ${modelCount} models`);
    
    // Check model structure
    if (models.DECISION_MODELS && models.DECISION_MODELS.length > 0) {
      const sampleModel = models.DECISION_MODELS[0];
      const hasRequiredFields = 
        sampleModel.id && 
        sampleModel.name && 
        sampleModel.category &&
        sampleModel.description;
      
      logTest('Model structure valid', hasRequiredFields, 
        hasRequiredFields ? '' : 'Missing required fields in models');
    }
  } catch (e) {
    logTest('Models module loads', false, e.message);
  }
}

// Test 5: Test server endpoints
function testServer() {
  console.log(`\n${colors.blue}🌐 Testing Server Endpoints...${colors.reset}`);
  
  const endpoints = [
    { path: '/', method: 'GET', name: 'Home page' },
    { path: '/models', method: 'GET', name: 'Models page' },
    { path: '/quick-start', method: 'GET', name: 'Quick start page' },
    { path: '/login', method: 'GET', name: 'Login page' },
    { path: '/register', method: 'GET', name: 'Register page' },
    { path: '/api/models', method: 'GET', name: 'API: Get models' },
    { path: '/api/health', method: 'GET', name: 'API: Health check' }
  ];
  
  console.log(`${colors.yellow}Note: Start the server to test endpoints${colors.reset}`);
  
  // Check if server is running
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/health',
    method: 'GET',
    timeout: 2000
  };
  
  const req = http.request(options, (res) => {
    if (res.statusCode === 200) {
      console.log(`${colors.green}Server is running!${colors.reset}`);
      
      // Test all endpoints
      endpoints.forEach(endpoint => {
        const testOptions = {
          ...options,
          path: endpoint.path,
          method: endpoint.method
        };
        
        const testReq = http.request(testOptions, (testRes) => {
          logTest(`Endpoint: ${endpoint.name}`, 
            testRes.statusCode < 400,
            testRes.statusCode >= 400 ? `Status: ${testRes.statusCode}` : '');
        });
        
        testReq.on('error', () => {
          logTest(`Endpoint: ${endpoint.name}`, false, 'Request failed');
        });
        
        testReq.end();
      });
    }
  });
  
  req.on('error', () => {
    console.log(`${colors.yellow}Server not running - skipping endpoint tests${colors.reset}`);
  });
  
  req.end();
}

// Test 6: Check environment variables
function testEnvironment() {
  console.log(`\n${colors.blue}🔐 Testing Environment Configuration...${colors.reset}`);
  
  const envPath = path.join(__dirname, '..', '.env');
  
  if (!fs.existsSync(envPath)) {
    logTest('Environment file exists', false, '.env file not found');
    return;
  }
  
  // Load .env file
  require('dotenv').config({ path: envPath });
  
  const requiredEnvVars = [
    'NODE_ENV',
    'PORT',
    'SESSION_SECRET',
    'DATABASE_PATH'
  ];
  
  requiredEnvVars.forEach(varName => {
    const exists = process.env[varName] !== undefined;
    logTest(`Env var: ${varName}`, exists, exists ? '' : 'Not set in .env');
  });
}

// Test 7: Check file permissions
function testPermissions() {
  console.log(`\n${colors.blue}🔒 Testing File Permissions...${colors.reset}`);
  
  const checkFiles = [
    'server.js',
    'scripts/init-db.js',
    'scripts/seed-data.js',
    'database.db'
  ];
  
  checkFiles.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    
    if (fs.existsSync(filePath)) {
      try {
        fs.accessSync(filePath, fs.constants.R_OK);
        logTest(`Read permission: ${file}`, true);
      } catch (e) {
        logTest(`Read permission: ${file}`, false, 'No read access');
      }
      
      // Check write permission for database
      if (file === 'database.db') {
        try {
          fs.accessSync(filePath, fs.constants.W_OK);
          logTest(`Write permission: ${file}`, true);
        } catch (e) {
          logTest(`Write permission: ${file}`, false, 'No write access');
        }
      }
    }
  });
}

// Main test runner
function runTests() {
  console.log(`${colors.blue}${'='.repeat(50)}${colors.reset}`);
  console.log(`${colors.blue}🧪 Decision Maker Pro - Application Test Suite${colors.reset}`);
  console.log(`${colors.blue}${'='.repeat(50)}${colors.reset}`);
  
  testRequiredFiles();
  
  setTimeout(() => {
    testDatabase();
  }, 500);
  
  setTimeout(() => {
    testDependencies();
  }, 1000);
  
  setTimeout(() => {
    testModels();
  }, 1500);
  
  setTimeout(() => {
    testEnvironment();
  }, 2000);
  
  setTimeout(() => {
    testPermissions();
  }, 2500);
  
  setTimeout(() => {
    testServer();
  }, 3000);
  
  // Print summary
  setTimeout(() => {
    console.log(`\n${colors.blue}${'='.repeat(50)}${colors.reset}`);
    console.log(`${colors.blue}📊 Test Summary${colors.reset}`);
    console.log(`${colors.blue}${'='.repeat(50)}${colors.reset}`);
    console.log(`${colors.green}Passed: ${passedTests}${colors.reset}`);
    console.log(`${colors.red}Failed: ${failedTests}${colors.reset}`);
    
    const passRate = passedTests / (passedTests + failedTests) * 100;
    
    if (passRate === 100) {
      console.log(`\n${colors.green}🎉 All tests passed! Application is ready for deployment.${colors.reset}`);
    } else if (passRate >= 80) {
      console.log(`\n${colors.yellow}⚠️  Most tests passed (${passRate.toFixed(1)}%). Review failed tests.${colors.reset}`);
    } else {
      console.log(`\n${colors.red}❌ Many tests failed (${passRate.toFixed(1)}% passed). Fix issues before deployment.${colors.reset}`);
    }
    
    // List failed tests
    if (failedTests > 0) {
      console.log(`\n${colors.red}Failed Tests:${colors.reset}`);
      testResults
        .filter(t => !t.passed)
        .forEach(t => {
          console.log(`  - ${t.name}${t.message ? ': ' + t.message : ''}`);
        });
    }
  }, 4000);
}

// Run the tests
runTests();
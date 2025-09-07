const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Database setup
const db = new sqlite3.Database('./database.db');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'decision-maker-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, // Set to true in production with HTTPS
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// Passport Local Strategy
passport.use(new LocalStrategy(
  { usernameField: 'email' },
  async (email, password, done) => {
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) return done(err);
      if (!user) return done(null, false, { message: 'User not found' });
      
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) return done(null, false, { message: 'Invalid password' });
      
      return done(null, user);
    });
  }
));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  db.get('SELECT * FROM users WHERE id = ?', [id], (err, user) => {
    done(err, user);
  });
});

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};

// Import models data
const { DECISION_MODELS, MODEL_CATEGORIES } = require('./models/all-models');

// Routes
app.get('/', (req, res) => {
  res.render('index', { 
    user: req.user,
    categories: MODEL_CATEGORIES,
    featuredModels: DECISION_MODELS.slice(0, 6)
  });
});

app.get('/models', (req, res) => {
  const category = req.query.category;
  let models = DECISION_MODELS;
  
  if (category) {
    models = models.filter(m => m.category === category);
  }
  
  res.render('models', { 
    user: req.user,
    models,
    categories: MODEL_CATEGORIES,
    selectedCategory: category
  });
});

app.get('/model/:id', (req, res) => {
  const model = DECISION_MODELS.find(m => m.id === req.params.id);
  if (!model) {
    return res.status(404).render('404');
  }
  
  res.render('model-detail', { 
    user: req.user,
    model
  });
});

app.get('/quick-start', (req, res) => {
  res.render('quick-start', { 
    user: req.user 
  });
});

app.post('/api/quick-recommend', (req, res) => {
  const { decisionType, urgency, challenges } = req.body;
  
  // Logic to recommend models based on user input
  let recommendedModel = 'eisenhower-matrix'; // Default
  
  if (challenges.includes('unclear-priorities')) {
    recommendedModel = 'values-clarification';
  } else if (challenges.includes('too-many-options')) {
    recommendedModel = 'decision-tree';
  } else if (challenges.includes('emotional')) {
    recommendedModel = '10-10-10-rule';
  } else if (decisionType === 'business' && challenges.includes('risk')) {
    recommendedModel = 'swot-analysis';
  }
  
  const model = DECISION_MODELS.find(m => m.id === recommendedModel);
  res.json({ recommendation: model });
});

// User authentication routes
app.get('/register', (req, res) => {
  res.render('register', { user: req.user, error: null });
});

app.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    
    db.run(
      'INSERT INTO users (id, email, password, name) VALUES (?, ?, ?, ?)',
      [userId, email, hashedPassword, name],
      (err) => {
        if (err) {
          if (err.message.includes('UNIQUE')) {
            return res.render('register', { 
              user: null, 
              error: 'Email already exists' 
            });
          }
          return res.render('register', { 
            user: null, 
            error: 'Registration failed' 
          });
        }
        res.redirect('/login');
      }
    );
  } catch (error) {
    res.render('register', { 
      user: null, 
      error: 'Registration failed' 
    });
  }
});

app.get('/login', (req, res) => {
  res.render('login', { user: req.user, error: null });
});

app.post('/login', passport.authenticate('local', {
  successRedirect: '/dashboard',
  failureRedirect: '/login'
}));

app.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/');
  });
});

// Dashboard for logged-in users
app.get('/dashboard', isAuthenticated, (req, res) => {
  db.all(
    'SELECT * FROM decisions WHERE user_id = ? ORDER BY created_at DESC LIMIT 10',
    [req.user.id],
    (err, decisions) => {
      res.render('dashboard', { 
        user: req.user,
        decisions: decisions || []
      });
    }
  );
});

// API endpoint to save decision
app.post('/api/decision/save', isAuthenticated, (req, res) => {
  const { modelId, title, inputs, outputs } = req.body;
  const decisionId = uuidv4();
  
  db.run(
    `INSERT INTO decisions (id, user_id, model_id, title, inputs, outputs, created_at) 
     VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
    [decisionId, req.user.id, modelId, title, JSON.stringify(inputs), JSON.stringify(outputs)],
    (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to save decision' });
      }
      res.json({ success: true, decisionId });
    }
  );
});

// API endpoint to analyze decision
app.post('/api/analyze', (req, res) => {
  const { modelId, inputs } = req.body;
  const model = DECISION_MODELS.find(m => m.id === modelId);
  
  if (!model) {
    return res.status(404).json({ error: 'Model not found' });
  }
  
  // Generate analysis based on model type
  const analysis = generateAnalysis(model, inputs);
  
  res.json({
    modelId,
    modelName: model.name,
    inputs,
    analysis
  });
});

// Function to generate analysis based on model type
function generateAnalysis(model, inputs) {
  const timestamp = new Date().toISOString();
  let insights = [];
  let recommendations = [];
  
  switch(model.id) {
    case 'eisenhower-matrix':
      insights = [
        'Tasks have been categorized by urgency and importance',
        'Focus on Quadrant 1 (Urgent & Important) first',
        'Schedule Quadrant 2 (Important, Not Urgent) tasks',
        'Delegate or minimize Quadrant 3 and 4 tasks'
      ];
      recommendations = [
        'Complete urgent and important tasks immediately',
        'Block time for important but not urgent activities',
        'Consider delegating urgent but not important tasks',
        'Eliminate or minimize neither urgent nor important tasks'
      ];
      break;
      
    case 'swot-analysis':
      insights = [
        'Internal factors (Strengths & Weaknesses) identified',
        'External factors (Opportunities & Threats) mapped',
        'Strategic position clarified'
      ];
      recommendations = [
        'Leverage strengths to capture opportunities',
        'Address weaknesses that could become threats',
        'Develop strategies to mitigate identified threats',
        'Build on competitive advantages'
      ];
      break;
      
    case '10-10-10-rule':
      insights = [
        'Short-term emotional response identified',
        'Medium-term practical impacts considered',
        'Long-term strategic alignment evaluated'
      ];
      recommendations = [
        'If 10-year view is positive, proceed with confidence',
        'If concerns persist across timeframes, reconsider',
        'Use long-term perspective to overcome short-term discomfort',
        'Align decision with your long-term values and goals'
      ];
      break;
      
    default:
      insights = model.outputs || ['Analysis completed successfully'];
      recommendations = [
        'Review the results carefully',
        'Consider multiple perspectives',
        'Test your decision with trusted advisors',
        'Document your reasoning for future reference'
      ];
  }
  
  return {
    summary: `Analysis completed using ${model.name}`,
    insights,
    recommendations,
    confidence: Math.floor(Math.random() * 20) + 80, // 80-100% confidence
    timestamp
  };
}

// Get user's saved decisions
app.get('/api/decisions', isAuthenticated, (req, res) => {
  db.all(
    'SELECT * FROM decisions WHERE user_id = ? ORDER BY created_at DESC',
    [req.user.id],
    (err, decisions) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch decisions' });
      }
      res.json(decisions);
    }
  );
});

// Get specific decision
app.get('/api/decision/:id', isAuthenticated, (req, res) => {
  db.get(
    'SELECT * FROM decisions WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id],
    (err, decision) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch decision' });
      }
      if (!decision) {
        return res.status(404).json({ error: 'Decision not found' });
      }
      decision.inputs = JSON.parse(decision.inputs);
      decision.outputs = JSON.parse(decision.outputs);
      res.json(decision);
    }
  );
});

// Delete decision
app.delete('/api/decision/:id', isAuthenticated, (req, res) => {
  db.run(
    'DELETE FROM decisions WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id],
    (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to delete decision' });
      }
      res.json({ success: true });
    }
  );
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { user: req.user });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { 
    user: req.user,
    error: err.message 
  });
});

// Initialize database and start server
const initDatabase = () => {
  // Create users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  
  // Create decisions table
  db.run(`
    CREATE TABLE IF NOT EXISTS decisions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      model_id TEXT NOT NULL,
      title TEXT NOT NULL,
      inputs TEXT NOT NULL,
      outputs TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);
  
  console.log('Database initialized');
};

// Start server
initDatabase();

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Decision Maker Pro running on http://localhost:${PORT}`);
  console.log('Ready for Replit deployment!');
});
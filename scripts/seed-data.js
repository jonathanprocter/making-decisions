#!/usr/bin/env node

/**
 * Database Seed Script
 * Populates the database with sample data for testing
 */

const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

// Database path
const DB_PATH = path.join(__dirname, '..', 'database.db');

// Connect to database
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err);
    process.exit(1);
  }
  console.log('✅ Connected to SQLite database');
});

// Sample users
const sampleUsers = [
  {
    id: 'demo-user-' + Date.now(),
    email: 'demo@example.com',
    password: 'demo123',
    name: 'Demo User'
  },
  {
    id: 'admin-user-' + Date.now() + 1,
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin User'
  },
  {
    id: 'john-doe-' + Date.now() + 2,
    email: 'john.doe@example.com',
    password: 'password123',
    name: 'John Doe'
  },
  {
    id: 'jane-doe-' + Date.now() + 3,
    email: 'jane.doe@example.com',
    password: 'password123',
    name: 'Jane Doe'
  }
];

// Sample decisions
const sampleDecisions = [
  {
    title: 'Career Change Decision',
    description: 'Evaluating whether to switch from marketing to software development',
    model_id: 'swot-analysis',
    model_name: 'SWOT Analysis',
    category: 'How to improve myself',
    status: 'completed',
    priority: 'high',
    inputs: JSON.stringify({
      strengths: ['Good analytical skills', 'Quick learner', 'Problem-solving abilities'],
      weaknesses: ['No formal CS education', 'Limited coding experience'],
      opportunities: ['Growing tech industry', 'Remote work options', 'Higher salary potential'],
      threats: ['Competitive job market', 'Need to invest time in learning']
    }),
    outputs: JSON.stringify({
      recommendation: 'Proceed with career change but start with part-time learning',
      confidence: 75
    }),
    analysis: 'The SWOT analysis reveals strong potential for successful career transition with proper preparation.',
    notes: 'Consider bootcamp or online courses to accelerate learning',
    tags: 'career,education,planning'
  },
  {
    title: 'Investment Portfolio Strategy',
    description: 'Deciding on investment allocation for retirement planning',
    model_id: 'risk-return-analysis',
    model_name: 'Risk-Return Analysis',
    category: 'How to better understand myself',
    status: 'in_progress',
    priority: 'medium',
    inputs: JSON.stringify({
      currentAge: 35,
      retirementAge: 65,
      riskTolerance: 'moderate',
      currentSavings: 50000,
      monthlyContribution: 1000
    }),
    outputs: null,
    analysis: null,
    notes: 'Meeting with financial advisor next week',
    tags: 'finance,investment,retirement'
  },
  {
    title: 'Team Restructuring Plan',
    description: 'Reorganizing development team for better efficiency',
    model_id: 'team-model',
    model_name: 'Team Model',
    category: 'How to work better with others',
    status: 'in_progress',
    priority: 'high',
    inputs: JSON.stringify({
      currentTeamSize: 12,
      projectTypes: ['Web Development', 'Mobile Apps', 'API Services'],
      painPoints: ['Communication gaps', 'Unclear responsibilities', 'Slow decision making']
    }),
    outputs: null,
    analysis: null,
    notes: 'Gathering feedback from team members',
    tags: 'management,team,organization'
  },
  {
    title: 'Product Launch Strategy',
    description: 'Planning the launch of new SaaS product',
    model_id: 'eisenhower-matrix',
    model_name: 'Eisenhower Matrix',
    category: 'How to make better decisions',
    status: 'completed',
    priority: 'high',
    inputs: JSON.stringify({
      urgent_important: ['Fix critical bugs', 'Finalize pricing', 'Prepare launch materials'],
      not_urgent_important: ['Build partnership network', 'Create documentation', 'Plan content strategy'],
      urgent_not_important: ['Respond to inquiries', 'Update social media'],
      not_urgent_not_important: ['Redesign admin panel', 'Add nice-to-have features']
    }),
    outputs: JSON.stringify({
      focusAreas: ['Critical bugs and pricing must be completed first'],
      timeline: '2 weeks for urgent/important, 4 weeks for full launch'
    }),
    analysis: 'Clear prioritization achieved. Focus on urgent and important items for successful launch.',
    notes: 'Launch date set for end of month',
    tags: 'product,launch,strategy,planning'
  }
];

// Sample templates
const sampleTemplates = [
  {
    model_id: 'swot-analysis',
    name: 'Business Decision Template',
    description: 'Standard template for business-related SWOT analysis',
    template_data: JSON.stringify({
      strengths: ['Market position', 'Brand recognition', 'Team expertise'],
      weaknesses: ['Limited resources', 'Geographic constraints'],
      opportunities: ['Market growth', 'New technologies'],
      threats: ['Competition', 'Economic uncertainty']
    }),
    is_public: true,
    usage_count: 15
  },
  {
    model_id: 'eisenhower-matrix',
    name: 'Weekly Planning Template',
    description: 'Template for weekly task prioritization',
    template_data: JSON.stringify({
      urgent_important: ['Client deliverables', 'Critical fixes'],
      not_urgent_important: ['Strategic planning', 'Skill development'],
      urgent_not_important: ['Some meetings', 'Routine reports'],
      not_urgent_not_important: ['Nice-to-have features']
    }),
    is_public: true,
    usage_count: 23
  }
];

// Function to seed users
async function seedUsers() {
  console.log('🌱 Seeding users...');
  
  for (const user of sampleUsers) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    
    db.run(
      `INSERT OR IGNORE INTO users (id, email, password, name) 
       VALUES (?, ?, ?, ?)`,
      [user.id, user.email, hashedPassword, user.name],
      function(err) {
        if (err) {
          console.error(`Error inserting user ${user.name}:`, err);
        } else if (this.changes > 0) {
          console.log(`✅ Created user: ${user.name} (${user.email})`);
        } else {
          console.log(`⏭️  User already exists: ${user.email}`);
        }
      }
    );
  }
}

// Function to seed decisions
function seedDecisions() {
  console.log('🌱 Seeding decisions...');
  
  // Get demo user ID
  db.get('SELECT id FROM users WHERE email = ?', ['demo@example.com'], (err, user) => {
    if (err || !user) {
      console.error('Error finding demo user:', err);
      return;
    }
    
    sampleDecisions.forEach((decision, index) => {
      // Assign decisions to different users
      const userId = index < 2 ? user.id : user.id;
      
      db.run(
        `INSERT INTO decisions (
          id, user_id, model_id, title, inputs, outputs
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          'decision-' + Date.now() + '-' + index,
          userId,
          decision.model_id,
          decision.title,
          decision.inputs,
          decision.outputs || JSON.stringify({ status: 'pending' })
        ],
        function(err) {
          if (err) {
            console.error(`Error inserting decision:`, err);
          } else {
            console.log(`✅ Created decision: ${decision.title}`);
          }
        }
      );
    });
  });
}

// Function to seed templates
function seedTemplates() {
  console.log('🌱 Seeding templates...');
  
  // Get demo user ID
  db.get('SELECT id FROM users WHERE email = ?', ['demo@example.com'], (err, user) => {
    if (err || !user) {
      console.error('Error finding demo user:', err);
      return;
    }
    
    sampleTemplates.forEach(template => {
      db.run(
        `INSERT INTO decision_templates (
          user_id, model_id, name, description, template_data, is_public, usage_count
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          user.id,
          template.model_id,
          template.name,
          template.description,
          template.template_data,
          template.is_public,
          template.usage_count
        ],
        function(err) {
          if (err) {
            console.error(`Error inserting template:`, err);
          } else {
            console.log(`✅ Created template: ${template.name}`);
          }
        }
      );
    });
  });
}

// Function to add sample analytics
function seedAnalytics() {
  console.log('🌱 Seeding analytics...');
  
  const events = [
    { event_type: 'page_view', event_data: JSON.stringify({ page: '/models' }) },
    { event_type: 'model_used', event_data: JSON.stringify({ model: 'swot-analysis' }) },
    { event_type: 'decision_created', event_data: JSON.stringify({ model: 'eisenhower-matrix' }) },
    { event_type: 'user_login', event_data: JSON.stringify({ method: 'password' }) }
  ];
  
  events.forEach(event => {
    db.run(
      `INSERT INTO analytics (event_type, event_data) VALUES (?, ?)`,
      [event.event_type, event.event_data],
      function(err) {
        if (err) {
          console.error(`Error inserting analytics:`, err);
        } else {
          console.log(`✅ Created analytics event: ${event.event_type}`);
        }
      }
    );
  });
}

// Main seeding function
async function seedDatabase() {
  console.log('🚀 Starting database seeding...');
  
  // Seed in sequence
  await seedUsers();
  
  // Wait a bit for users to be created
  setTimeout(() => {
    seedDecisions();
    seedTemplates();
    seedAnalytics();
    
    // Close database after seeding
    setTimeout(() => {
      db.close((err) => {
        if (err) {
          console.error('Error closing database:', err);
        } else {
          console.log('✅ Database seeding complete!');
          console.log('📝 Sample credentials:');
          console.log('   Username: demo / Password: demo123');
          console.log('   Username: admin / Password: admin123');
        }
      });
    }, 3000);
  }, 1000);
}

// Run seeding
seedDatabase();
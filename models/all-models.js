// Complete catalog of all 50 decision-making models from "The Decision Book"

const MODEL_CATEGORIES = {
  improve: {
    id: 'improve',
    name: 'How to Improve Yourself',
    description: 'Tools for personal growth and productivity',
    color: 'blue',
    icon: '🎯'
  },
  'understand-self': {
    id: 'understand-self', 
    name: 'How to Understand Yourself Better',
    description: 'Self-reflection and awareness tools',
    color: 'purple',
    icon: '🪞'
  },
  'understand-others': {
    id: 'understand-others',
    name: 'How to Understand Others Better', 
    description: 'Tools for empathy and relationships',
    color: 'green',
    icon: '🤝'
  },
  'improve-others': {
    id: 'improve-others',
    name: 'How to Improve Others',
    description: 'Leadership and mentoring tools',
    color: 'orange',
    icon: '🌟'
  }
};

const DECISION_MODELS = [
  // ============= SECTION 1: HOW TO IMPROVE YOURSELF (15 models) =============
  {
    id: 'eisenhower-matrix',
    name: 'Eisenhower Matrix',
    category: 'improve',
    description: 'Prioritize tasks based on urgency and importance',
    purpose: 'Time management and prioritization',
    structure: 'matrix-2x2',
    icon: '⚡',
    inputs: [
      { name: 'tasks', type: 'textarea', label: 'List your tasks (one per line)', required: true }
    ],
    instructions: [
      'List all your tasks',
      'Evaluate each for urgency (time-sensitive)',
      'Evaluate each for importance (impact)',
      'Place in appropriate quadrant',
      'Focus on Important-Urgent first'
    ]
  },
  {
    id: 'swot-analysis',
    name: 'SWOT Analysis',
    category: 'improve',
    description: 'Analyze strengths, weaknesses, opportunities, and threats',
    purpose: 'Strategic planning and solution finding',
    structure: 'matrix-2x2',
    icon: '📊',
    inputs: [
      { name: 'context', type: 'text', label: 'What are you analyzing?', required: true },
      { name: 'strengths', type: 'textarea', label: 'Strengths (internal positive)', required: true },
      { name: 'weaknesses', type: 'textarea', label: 'Weaknesses (internal negative)', required: true },
      { name: 'opportunities', type: 'textarea', label: 'Opportunities (external positive)', required: true },
      { name: 'threats', type: 'textarea', label: 'Threats (external negative)', required: true }
    ],
    instructions: [
      'Define what you are analyzing',
      'List internal strengths',
      'Identify internal weaknesses',
      'Explore external opportunities',
      'Consider external threats'
    ]
  },
  {
    id: 'bcg-box',
    name: 'BCG Box',
    category: 'improve',
    description: 'Evaluate investments and resource allocation',
    purpose: 'Portfolio management and investment decisions',
    structure: 'matrix-2x2',
    icon: '💼',
    inputs: [
      { name: 'items', type: 'textarea', label: 'List items to evaluate', required: true },
      { name: 'market_growth', type: 'textarea', label: 'Market growth rate for each', required: true },
      { name: 'market_share', type: 'textarea', label: 'Market share for each', required: true }
    ],
    instructions: [
      'List all items/investments to evaluate',
      'Assess market growth rate (high/low)',
      'Determine market share (high/low)',
      'Categorize as Stars, Cash Cows, Question Marks, or Dogs',
      'Allocate resources accordingly'
    ]
  },
  {
    id: 'project-portfolio',
    name: 'Project Portfolio Matrix',
    category: 'improve',
    description: 'Balance risk and reward across projects',
    purpose: 'Project selection and resource allocation',
    structure: 'matrix-2x2',
    icon: '📈',
    inputs: [
      { name: 'projects', type: 'textarea', label: 'List your projects', required: true },
      { name: 'risk_levels', type: 'textarea', label: 'Risk level for each (high/low)', required: true },
      { name: 'rewards', type: 'textarea', label: 'Expected reward for each (high/low)', required: true }
    ],
    instructions: [
      'List all potential projects',
      'Assess risk level for each',
      'Estimate potential rewards',
      'Plot on risk-reward matrix',
      'Select balanced portfolio'
    ]
  },
  {
    id: 'morphological-box',
    name: 'Morphological Box',
    category: 'improve',
    description: 'Generate creative solutions through systematic combination',
    purpose: 'Creative problem-solving and innovation',
    structure: 'grid',
    icon: '🎨',
    inputs: [
      { name: 'problem', type: 'text', label: 'Define the problem', required: true },
      { name: 'parameters', type: 'textarea', label: 'List key parameters/dimensions', required: true },
      { name: 'options', type: 'textarea', label: 'List options for each parameter', required: true }
    ],
    instructions: [
      'Define the problem clearly',
      'Identify key parameters',
      'List options for each parameter',
      'Combine options systematically',
      'Evaluate combinations for feasibility'
    ]
  },
  {
    id: 'pros-cons-list',
    name: 'Pros and Cons List',
    category: 'improve',
    description: 'Simple decision-making through comparison',
    purpose: 'Quick decision evaluation',
    structure: 'list',
    icon: '⚖️',
    inputs: [
      { name: 'decision', type: 'text', label: 'What decision are you making?', required: true },
      { name: 'pros', type: 'textarea', label: 'List all pros', required: true },
      { name: 'cons', type: 'textarea', label: 'List all cons', required: true },
      { name: 'weight', type: 'checkbox', label: 'Weight by importance?', required: false }
    ],
    instructions: [
      'Define the decision',
      'List all advantages',
      'List all disadvantages',
      'Optionally weight items',
      'Compare totals'
    ]
  },
  {
    id: '10-10-10-rule',
    name: '10-10-10 Rule',
    category: 'improve',
    description: 'Consider decisions across time horizons',
    purpose: 'Long-term perspective on decisions',
    structure: 'timeline',
    icon: '⏰',
    inputs: [
      { name: 'decision', type: 'text', label: 'What decision are you facing?', required: true },
      { name: 'feel_10min', type: 'textarea', label: 'How will you feel in 10 minutes?', required: true },
      { name: 'feel_10months', type: 'textarea', label: 'How will you feel in 10 months?', required: true },
      { name: 'feel_10years', type: 'textarea', label: 'How will you feel in 10 years?', required: true }
    ],
    instructions: [
      'State your decision',
      'Consider immediate feelings',
      'Project medium-term impact',
      'Envision long-term consequences',
      'Use perspective to guide choice'
    ]
  },
  {
    id: 'decision-tree',
    name: 'Decision Tree',
    category: 'improve',
    description: 'Map out decision paths and outcomes',
    purpose: 'Visualize complex multi-step decisions',
    structure: 'tree',
    icon: '🌳',
    inputs: [
      { name: 'root_decision', type: 'text', label: 'Main decision', required: true },
      { name: 'options', type: 'textarea', label: 'List all options', required: true },
      { name: 'outcomes', type: 'textarea', label: 'Possible outcomes for each', required: true }
    ],
    instructions: [
      'Define main decision',
      'List all choices',
      'Map possible outcomes',
      'Trace decision paths',
      'Identify optimal route'
    ]
  },
  {
    id: 'rubber-band',
    name: 'Rubber Band Model',
    category: 'improve',
    description: 'Balance between current state and desired future',
    purpose: 'Change management and goal setting',
    structure: 'tension',
    icon: '🎯',
    inputs: [
      { name: 'current_state', type: 'textarea', label: 'Describe current situation', required: true },
      { name: 'desired_state', type: 'textarea', label: 'Describe desired future', required: true },
      { name: 'forces_for', type: 'textarea', label: 'Forces supporting change', required: true },
      { name: 'forces_against', type: 'textarea', label: 'Forces resisting change', required: true }
    ],
    instructions: [
      'Define current state',
      'Envision desired state',
      'Identify supporting forces',
      'Identify resisting forces',
      'Develop strategies to shift balance'
    ]
  },
  {
    id: 'pareto-principle',
    name: 'Pareto Principle (80/20)',
    category: 'improve',
    description: 'Focus on the vital few that yield most results',
    purpose: 'Efficiency and resource optimization',
    structure: 'ranking',
    icon: '📊',
    inputs: [
      { name: 'activities', type: 'textarea', label: 'List all activities/items', required: true },
      { name: 'impact', type: 'textarea', label: 'Impact/value of each (1-10)', required: true },
      { name: 'effort', type: 'textarea', label: 'Effort required for each (1-10)', required: true }
    ],
    instructions: [
      'List all activities',
      'Rate impact of each',
      'Rate effort required',
      'Identify top 20% by impact',
      'Focus resources on vital few'
    ]
  },
  {
    id: 'smart-goals',
    name: 'SMART Goals',
    category: 'improve',
    description: 'Set specific, measurable, achievable, relevant, time-bound goals',
    purpose: 'Goal setting and achievement',
    structure: 'checklist',
    icon: '🎯',
    inputs: [
      { name: 'goal', type: 'text', label: 'Your goal', required: true },
      { name: 'specific', type: 'textarea', label: 'How is it Specific?', required: true },
      { name: 'measurable', type: 'textarea', label: 'How will you Measure it?', required: true },
      { name: 'achievable', type: 'textarea', label: 'Why is it Achievable?', required: true },
      { name: 'relevant', type: 'textarea', label: 'Why is it Relevant?', required: true },
      { name: 'timebound', type: 'text', label: 'Target completion date', required: true }
    ],
    instructions: [
      'State your goal',
      'Make it specific',
      'Define measurements',
      'Ensure achievability',
      'Confirm relevance',
      'Set deadline'
    ]
  },
  {
    id: 'energy-model',
    name: 'Energy Investment Model',
    category: 'improve',
    description: 'Manage energy levels for optimal performance',
    purpose: 'Personal energy management',
    structure: 'quadrant',
    icon: '⚡',
    inputs: [
      { name: 'activities', type: 'textarea', label: 'List daily activities', required: true },
      { name: 'energy_given', type: 'textarea', label: 'Energy each gives you (+/-)', required: true },
      { name: 'energy_taken', type: 'textarea', label: 'Energy each requires (1-10)', required: true }
    ],
    instructions: [
      'List all activities',
      'Rate energy given/taken',
      'Identify energy drains',
      'Find energy sources',
      'Optimize energy balance'
    ]
  },
  {
    id: 'gap-analysis',
    name: 'Gap Analysis',
    category: 'improve',
    description: 'Identify gaps between current and desired state',
    purpose: 'Strategic planning and improvement',
    structure: 'comparison',
    icon: '🔍',
    inputs: [
      { name: 'area', type: 'text', label: 'Area to analyze', required: true },
      { name: 'current_performance', type: 'textarea', label: 'Current performance/state', required: true },
      { name: 'desired_performance', type: 'textarea', label: 'Desired performance/state', required: true },
      { name: 'gaps', type: 'textarea', label: 'Identified gaps', required: true },
      { name: 'actions', type: 'textarea', label: 'Actions to close gaps', required: true }
    ],
    instructions: [
      'Define area of focus',
      'Assess current state',
      'Define desired state',
      'Identify specific gaps',
      'Plan bridging actions'
    ]
  },
  {
    id: 'risk-matrix',
    name: 'Risk Assessment Matrix',
    category: 'improve',
    description: 'Evaluate and prioritize risks',
    purpose: 'Risk management and mitigation',
    structure: 'matrix-2x2',
    icon: '⚠️',
    inputs: [
      { name: 'risks', type: 'textarea', label: 'List potential risks', required: true },
      { name: 'probability', type: 'textarea', label: 'Probability of each (1-5)', required: true },
      { name: 'impact', type: 'textarea', label: 'Impact if occurs (1-5)', required: true },
      { name: 'mitigation', type: 'textarea', label: 'Mitigation strategies', required: true }
    ],
    instructions: [
      'Identify all risks',
      'Rate probability',
      'Rate potential impact',
      'Plot on risk matrix',
      'Develop mitigation plans'
    ]
  },
  {
    id: 'kano-model',
    name: 'Kano Model',
    category: 'improve',
    description: 'Prioritize features based on customer satisfaction',
    purpose: 'Product development and feature prioritization',
    structure: 'classification',
    icon: '😊',
    inputs: [
      { name: 'features', type: 'textarea', label: 'List features/attributes', required: true },
      { name: 'category', type: 'textarea', label: 'Category (Basic/Performance/Delight)', required: true },
      { name: 'satisfaction', type: 'textarea', label: 'Customer satisfaction impact', required: true }
    ],
    instructions: [
      'List all features',
      'Categorize each feature',
      'Assess satisfaction impact',
      'Prioritize accordingly',
      'Balance feature mix'
    ]
  },

  // ============= SECTION 2: HOW TO UNDERSTAND YOURSELF BETTER (13 models) =============
  {
    id: 'values-clarification',
    name: 'Values Clarification',
    category: 'understand-self',
    description: 'Identify and prioritize your core values',
    purpose: 'Align decisions with personal values',
    structure: 'ranking',
    icon: '💎',
    inputs: [
      { name: 'values', type: 'checkbox-group', label: 'Select important values', 
        options: ['Family', 'Career', 'Health', 'Wealth', 'Adventure', 'Security', 'Creativity', 
                  'Independence', 'Community', 'Learning', 'Spirituality', 'Recognition'], 
        required: true },
      { name: 'top_five', type: 'textarea', label: 'Rank your top 5 values', required: true }
    ],
    instructions: [
      'Review values list',
      'Select all that resonate',
      'Narrow to top 10',
      'Rank top 5 in order',
      'Use for decision alignment'
    ]
  },
  {
    id: 'wheel-of-life',
    name: 'Wheel of Life',
    category: 'understand-self',
    description: 'Assess balance across life areas',
    purpose: 'Identify areas needing attention',
    structure: 'wheel',
    icon: '☸️',
    inputs: [
      { name: 'career', type: 'range', label: 'Career satisfaction (1-10)', min: 1, max: 10, required: true },
      { name: 'finances', type: 'range', label: 'Financial health (1-10)', min: 1, max: 10, required: true },
      { name: 'health', type: 'range', label: 'Physical health (1-10)', min: 1, max: 10, required: true },
      { name: 'relationships', type: 'range', label: 'Relationships (1-10)', min: 1, max: 10, required: true },
      { name: 'growth', type: 'range', label: 'Personal growth (1-10)', min: 1, max: 10, required: true },
      { name: 'fun', type: 'range', label: 'Fun & recreation (1-10)', min: 1, max: 10, required: true },
      { name: 'environment', type: 'range', label: 'Environment (1-10)', min: 1, max: 10, required: true },
      { name: 'spirituality', type: 'range', label: 'Spirituality (1-10)', min: 1, max: 10, required: true }
    ],
    instructions: [
      'Rate each life area',
      'View balance wheel',
      'Identify low areas',
      'Set improvement goals',
      'Re-assess periodically'
    ]
  },
  {
    id: 'johari-window',
    name: 'Johari Window',
    category: 'understand-self',
    description: 'Understand self-awareness and blind spots',
    purpose: 'Improve self-awareness and communication',
    structure: 'matrix-2x2',
    icon: '🪟',
    inputs: [
      { name: 'open_area', type: 'textarea', label: 'Known to self and others', required: true },
      { name: 'blind_spot', type: 'textarea', label: 'Unknown to self, known to others', required: true },
      { name: 'hidden_area', type: 'textarea', label: 'Known to self, hidden from others', required: true },
      { name: 'unknown', type: 'textarea', label: 'Unknown to self and others', required: true }
    ],
    instructions: [
      'List open characteristics',
      'Seek feedback for blind spots',
      'Identify hidden aspects',
      'Explore unknown potential',
      'Expand open area'
    ]
  },
  {
    id: 'personal-swot',
    name: 'Personal SWOT',
    category: 'understand-self',
    description: 'Analyze personal strengths and opportunities',
    purpose: 'Personal development planning',
    structure: 'matrix-2x2',
    icon: '🎯',
    inputs: [
      { name: 'strengths', type: 'textarea', label: 'Your strengths', required: true },
      { name: 'weaknesses', type: 'textarea', label: 'Your weaknesses', required: true },
      { name: 'opportunities', type: 'textarea', label: 'External opportunities', required: true },
      { name: 'threats', type: 'textarea', label: 'External threats', required: true }
    ],
    instructions: [
      'List personal strengths',
      'Acknowledge weaknesses',
      'Identify opportunities',
      'Recognize threats',
      'Create development plan'
    ]
  },
  {
    id: 'life-timeline',
    name: 'Life Timeline',
    category: 'understand-self',
    description: 'Map significant life events and patterns',
    purpose: 'Understand life patterns and trajectory',
    structure: 'timeline',
    icon: '📅',
    inputs: [
      { name: 'past_events', type: 'textarea', label: 'Significant past events', required: true },
      { name: 'present_situation', type: 'textarea', label: 'Current situation', required: true },
      { name: 'future_goals', type: 'textarea', label: 'Future goals/milestones', required: true }
    ],
    instructions: [
      'Map past milestones',
      'Assess current position',
      'Project future goals',
      'Identify patterns',
      'Plan next steps'
    ]
  },
  {
    id: 'skills-portfolio',
    name: 'Skills Portfolio',
    category: 'understand-self',
    description: 'Inventory and evaluate your skills',
    purpose: 'Career planning and development',
    structure: 'inventory',
    icon: '🛠️',
    inputs: [
      { name: 'technical_skills', type: 'textarea', label: 'Technical skills', required: true },
      { name: 'soft_skills', type: 'textarea', label: 'Soft skills', required: true },
      { name: 'developing_skills', type: 'textarea', label: 'Skills in development', required: true },
      { name: 'needed_skills', type: 'textarea', label: 'Skills to acquire', required: true }
    ],
    instructions: [
      'List current skills',
      'Rate proficiency levels',
      'Identify skill gaps',
      'Plan skill development',
      'Track progress'
    ]
  },
  {
    id: 'energy-audit',
    name: 'Personal Energy Audit',
    category: 'understand-self',
    description: 'Track what energizes and drains you',
    purpose: 'Optimize personal energy management',
    structure: 'audit',
    icon: '🔋',
    inputs: [
      { name: 'energizers', type: 'textarea', label: 'What energizes you?', required: true },
      { name: 'drainers', type: 'textarea', label: 'What drains you?', required: true },
      { name: 'peak_times', type: 'text', label: 'Your peak energy times', required: true },
      { name: 'low_times', type: 'text', label: 'Your low energy times', required: true }
    ],
    instructions: [
      'Identify energy sources',
      'Identify energy drains',
      'Map energy patterns',
      'Schedule accordingly',
      'Optimize energy use'
    ]
  },
  {
    id: 'role-model',
    name: 'Role Model Analysis',
    category: 'understand-self',
    description: 'Learn from people you admire',
    purpose: 'Personal development through modeling',
    structure: 'analysis',
    icon: '👤',
    inputs: [
      { name: 'role_models', type: 'textarea', label: 'List your role models', required: true },
      { name: 'qualities', type: 'textarea', label: 'Qualities you admire in each', required: true },
      { name: 'lessons', type: 'textarea', label: 'Lessons to learn from them', required: true },
      { name: 'application', type: 'textarea', label: 'How to apply in your life', required: true }
    ],
    instructions: [
      'Identify role models',
      'List admired qualities',
      'Extract key lessons',
      'Plan implementation',
      'Track progress'
    ]
  },
  {
    id: 'comfort-zone',
    name: 'Comfort Zone Map',
    category: 'understand-self',
    description: 'Map your comfort, stretch, and panic zones',
    purpose: 'Personal growth and challenge management',
    structure: 'zones',
    icon: '🎯',
    inputs: [
      { name: 'comfort_zone', type: 'textarea', label: 'Activities in comfort zone', required: true },
      { name: 'stretch_zone', type: 'textarea', label: 'Activities in stretch zone', required: true },
      { name: 'panic_zone', type: 'textarea', label: 'Activities in panic zone', required: true },
      { name: 'growth_plan', type: 'textarea', label: 'Plan to expand comfort zone', required: true }
    ],
    instructions: [
      'Map comfort zone',
      'Identify stretch zone',
      'Recognize panic zone',
      'Plan gradual expansion',
      'Track progress'
    ]
  },
  {
    id: 'passion-purpose',
    name: 'Passion-Purpose Matrix',
    category: 'understand-self',
    description: 'Align passion with purpose',
    purpose: 'Find meaningful direction',
    structure: 'matrix-2x2',
    icon: '❤️',
    inputs: [
      { name: 'passions', type: 'textarea', label: 'What are you passionate about?', required: true },
      { name: 'purposes', type: 'textarea', label: 'What gives you purpose?', required: true },
      { name: 'skills', type: 'textarea', label: 'What are you good at?', required: true },
      { name: 'needs', type: 'textarea', label: 'What does the world need?', required: true }
    ],
    instructions: [
      'List your passions',
      'Define your purpose',
      'Identify your skills',
      'Consider world needs',
      'Find intersection points'
    ]
  },
  {
    id: 'limiting-beliefs',
    name: 'Limiting Beliefs Identifier',
    category: 'understand-self',
    description: 'Identify and challenge limiting beliefs',
    purpose: 'Remove mental barriers',
    structure: 'challenge',
    icon: '🔓',
    inputs: [
      { name: 'beliefs', type: 'textarea', label: 'List limiting beliefs', required: true },
      { name: 'evidence_for', type: 'textarea', label: 'Evidence supporting beliefs', required: true },
      { name: 'evidence_against', type: 'textarea', label: 'Evidence against beliefs', required: true },
      { name: 'new_beliefs', type: 'textarea', label: 'Replacement beliefs', required: true }
    ],
    instructions: [
      'Identify limiting beliefs',
      'Examine supporting evidence',
      'Find contrary evidence',
      'Create new beliefs',
      'Practice new mindset'
    ]
  },
  {
    id: 'gratitude-map',
    name: 'Gratitude Mapping',
    category: 'understand-self',
    description: 'Map what you\'re grateful for',
    purpose: 'Cultivate positive mindset',
    structure: 'map',
    icon: '🙏',
    inputs: [
      { name: 'people', type: 'textarea', label: 'People you\'re grateful for', required: true },
      { name: 'experiences', type: 'textarea', label: 'Experiences you\'re grateful for', required: true },
      { name: 'things', type: 'textarea', label: 'Things you\'re grateful for', required: true },
      { name: 'qualities', type: 'textarea', label: 'Personal qualities you\'re grateful for', required: true }
    ],
    instructions: [
      'List grateful people',
      'Recall positive experiences',
      'Appreciate possessions',
      'Acknowledge strengths',
      'Practice daily gratitude'
    ]
  },
  {
    id: 'future-self',
    name: 'Future Self Visualization',
    category: 'understand-self',
    description: 'Envision your ideal future self',
    purpose: 'Goal setting and motivation',
    structure: 'visualization',
    icon: '🔮',
    inputs: [
      { name: 'future_1year', type: 'textarea', label: 'Yourself in 1 year', required: true },
      { name: 'future_5years', type: 'textarea', label: 'Yourself in 5 years', required: true },
      { name: 'future_10years', type: 'textarea', label: 'Yourself in 10 years', required: true },
      { name: 'steps', type: 'textarea', label: 'Steps to get there', required: true }
    ],
    instructions: [
      'Visualize 1-year self',
      'Envision 5-year self',
      'Dream 10-year self',
      'Identify required steps',
      'Start taking action'
    ]
  },

  // ============= SECTION 3: HOW TO UNDERSTAND OTHERS BETTER (13 models) =============
  {
    id: 'empathy-map',
    name: 'Empathy Map',
    category: 'understand-others',
    description: 'Understand someone else\'s perspective',
    purpose: 'Build empathy and improve communication',
    structure: 'canvas',
    icon: '🧠',
    inputs: [
      { name: 'person', type: 'text', label: 'Who are you trying to understand?', required: true },
      { name: 'thinks_feels', type: 'textarea', label: 'What do they THINK and FEEL?', required: true },
      { name: 'hears', type: 'textarea', label: 'What do they HEAR?', required: true },
      { name: 'sees', type: 'textarea', label: 'What do they SEE?', required: true },
      { name: 'says_does', type: 'textarea', label: 'What do they SAY and DO?', required: true },
      { name: 'pains', type: 'textarea', label: 'What are their PAINS?', required: true },
      { name: 'gains', type: 'textarea', label: 'What are their GAINS?', required: true }
    ],
    instructions: [
      'Identify the person',
      'Map their thoughts/feelings',
      'Consider their environment',
      'Observe their behavior',
      'Understand their motivations'
    ]
  },
  {
    id: 'stakeholder-analysis',
    name: 'Stakeholder Analysis',
    category: 'understand-others',
    description: 'Map and understand key stakeholders',
    purpose: 'Stakeholder management and engagement',
    structure: 'matrix',
    icon: '👥',
    inputs: [
      { name: 'stakeholders', type: 'textarea', label: 'List all stakeholders', required: true },
      { name: 'influence', type: 'textarea', label: 'Influence level (1-5)', required: true },
      { name: 'interest', type: 'textarea', label: 'Interest level (1-5)', required: true },
      { name: 'strategy', type: 'textarea', label: 'Engagement strategy for each', required: true }
    ],
    instructions: [
      'Identify stakeholders',
      'Assess influence level',
      'Assess interest level',
      'Plot on matrix',
      'Develop engagement strategies'
    ]
  },
  {
    id: 'team-dynamics',
    name: 'Team Dynamics Map',
    category: 'understand-others',
    description: 'Understand team roles and interactions',
    purpose: 'Improve team collaboration',
    structure: 'network',
    icon: '🤝',
    inputs: [
      { name: 'members', type: 'textarea', label: 'List team members', required: true },
      { name: 'roles', type: 'textarea', label: 'Role of each member', required: true },
      { name: 'strengths', type: 'textarea', label: 'Key strengths of each', required: true },
      { name: 'interactions', type: 'textarea', label: 'Key interactions/dependencies', required: true }
    ],
    instructions: [
      'Map team members',
      'Define roles clearly',
      'Identify strengths',
      'Map interactions',
      'Optimize collaboration'
    ]
  },
  {
    id: 'conflict-resolution',
    name: 'Conflict Resolution Matrix',
    category: 'understand-others',
    description: 'Analyze and resolve conflicts',
    purpose: 'Conflict management and resolution',
    structure: 'analysis',
    icon: '⚖️',
    inputs: [
      { name: 'parties', type: 'text', label: 'Parties involved', required: true },
      { name: 'positions', type: 'textarea', label: 'Stated positions', required: true },
      { name: 'interests', type: 'textarea', label: 'Underlying interests', required: true },
      { name: 'common_ground', type: 'textarea', label: 'Common ground', required: true },
      { name: 'solutions', type: 'textarea', label: 'Potential solutions', required: true }
    ],
    instructions: [
      'Identify parties',
      'Understand positions',
      'Uncover interests',
      'Find common ground',
      'Generate solutions'
    ]
  },
  {
    id: 'communication-styles',
    name: 'Communication Styles Matrix',
    category: 'understand-others',
    description: 'Adapt to different communication styles',
    purpose: 'Improve communication effectiveness',
    structure: 'styles',
    icon: '💬',
    inputs: [
      { name: 'person', type: 'text', label: 'Person to communicate with', required: true },
      { name: 'their_style', type: 'select', label: 'Their communication style',
        options: ['Direct', 'Analytical', 'Expressive', 'Amiable'], required: true },
      { name: 'your_style', type: 'select', label: 'Your communication style',
        options: ['Direct', 'Analytical', 'Expressive', 'Amiable'], required: true },
      { name: 'adaptation', type: 'textarea', label: 'How to adapt your approach', required: true }
    ],
    instructions: [
      'Identify their style',
      'Know your style',
      'Understand differences',
      'Plan adaptation',
      'Practice flexibility'
    ]
  },
  {
    id: 'trust-equation',
    name: 'Trust Equation',
    category: 'understand-others',
    description: 'Build and assess trust in relationships',
    purpose: 'Trust building and assessment',
    structure: 'equation',
    icon: '🤝',
    inputs: [
      { name: 'relationship', type: 'text', label: 'Relationship to assess', required: true },
      { name: 'credibility', type: 'range', label: 'Credibility (1-10)', min: 1, max: 10, required: true },
      { name: 'reliability', type: 'range', label: 'Reliability (1-10)', min: 1, max: 10, required: true },
      { name: 'intimacy', type: 'range', label: 'Intimacy (1-10)', min: 1, max: 10, required: true },
      { name: 'self_orientation', type: 'range', label: 'Self-orientation (1-10)', min: 1, max: 10, required: true }
    ],
    instructions: [
      'Assess credibility',
      'Evaluate reliability',
      'Consider intimacy',
      'Check self-orientation',
      'Calculate trust level'
    ]
  },
  {
    id: 'influence-map',
    name: 'Influence Mapping',
    category: 'understand-others',
    description: 'Map influence networks and relationships',
    purpose: 'Understand and leverage influence',
    structure: 'network',
    icon: '🎯',
    inputs: [
      { name: 'goal', type: 'text', label: 'What do you want to achieve?', required: true },
      { name: 'influencers', type: 'textarea', label: 'Key influencers', required: true },
      { name: 'relationships', type: 'textarea', label: 'Their relationships', required: true },
      { name: 'approach', type: 'textarea', label: 'Influence approach for each', required: true }
    ],
    instructions: [
      'Define your goal',
      'Identify influencers',
      'Map relationships',
      'Plan influence strategy',
      'Execute approach'
    ]
  },
  {
    id: 'cultural-dimensions',
    name: 'Cultural Dimensions',
    category: 'understand-others',
    description: 'Navigate cultural differences',
    purpose: 'Cross-cultural understanding',
    structure: 'dimensions',
    icon: '🌍',
    inputs: [
      { name: 'cultures', type: 'text', label: 'Cultures involved', required: true },
      { name: 'power_distance', type: 'textarea', label: 'Power distance differences', required: true },
      { name: 'individualism', type: 'textarea', label: 'Individual vs collective', required: true },
      { name: 'uncertainty', type: 'textarea', label: 'Uncertainty avoidance', required: true },
      { name: 'time_orientation', type: 'textarea', label: 'Time orientation', required: true }
    ],
    instructions: [
      'Identify cultures',
      'Assess power dynamics',
      'Compare individualism',
      'Understand uncertainty tolerance',
      'Adapt approach'
    ]
  },
  {
    id: 'personality-types',
    name: 'Personality Types Map',
    category: 'understand-others',
    description: 'Work effectively with different personalities',
    purpose: 'Personality-aware interaction',
    structure: 'types',
    icon: '🎭',
    inputs: [
      { name: 'person', type: 'text', label: 'Person to understand', required: true },
      { name: 'type', type: 'select', label: 'Personality type',
        options: ['Introvert', 'Extrovert', 'Thinker', 'Feeler', 'Judger', 'Perceiver'], required: true },
      { name: 'preferences', type: 'textarea', label: 'Their preferences', required: true },
      { name: 'approach', type: 'textarea', label: 'Best approach', required: true }
    ],
    instructions: [
      'Identify personality type',
      'Understand preferences',
      'Recognize differences',
      'Adapt interaction style',
      'Build rapport'
    ]
  },
  {
    id: 'motivation-drivers',
    name: 'Motivation Drivers',
    category: 'understand-others',
    description: 'Understand what motivates others',
    purpose: 'Effective motivation and engagement',
    structure: 'drivers',
    icon: '🚀',
    inputs: [
      { name: 'person', type: 'text', label: 'Person to motivate', required: true },
      { name: 'intrinsic', type: 'textarea', label: 'Intrinsic motivators', required: true },
      { name: 'extrinsic', type: 'textarea', label: 'Extrinsic motivators', required: true },
      { name: 'demotivators', type: 'textarea', label: 'What demotivates them', required: true },
      { name: 'strategy', type: 'textarea', label: 'Motivation strategy', required: true }
    ],
    instructions: [
      'Identify the person',
      'Find intrinsic drivers',
      'Note extrinsic factors',
      'Avoid demotivators',
      'Create motivation plan'
    ]
  },
  {
    id: 'listening-levels',
    name: 'Listening Levels',
    category: 'understand-others',
    description: 'Improve listening and understanding',
    purpose: 'Deep listening and connection',
    structure: 'levels',
    icon: '👂',
    inputs: [
      { name: 'conversation', type: 'text', label: 'Conversation context', required: true },
      { name: 'level1', type: 'textarea', label: 'What was said (facts)', required: true },
      { name: 'level2', type: 'textarea', label: 'How it was said (emotions)', required: true },
      { name: 'level3', type: 'textarea', label: 'What wasn\'t said (gaps)', required: true },
      { name: 'insights', type: 'textarea', label: 'Key insights gained', required: true }
    ],
    instructions: [
      'Listen for content',
      'Notice emotions',
      'Observe body language',
      'Identify gaps',
      'Synthesize understanding'
    ]
  },
  {
    id: 'feedback-preferences',
    name: 'Feedback Preferences Map',
    category: 'understand-others',
    description: 'Give feedback effectively',
    purpose: 'Effective feedback delivery',
    structure: 'preferences',
    icon: '💭',
    inputs: [
      { name: 'recipient', type: 'text', label: 'Feedback recipient', required: true },
      { name: 'style', type: 'select', label: 'Preferred feedback style',
        options: ['Direct', 'Gentle', 'Detailed', 'Big picture'], required: true },
      { name: 'timing', type: 'text', label: 'Best timing', required: true },
      { name: 'setting', type: 'text', label: 'Preferred setting', required: true },
      { name: 'approach', type: 'textarea', label: 'Feedback approach', required: true }
    ],
    instructions: [
      'Know the recipient',
      'Understand preferences',
      'Choose right time',
      'Select appropriate setting',
      'Deliver effectively'
    ]
  },
  {
    id: 'relationship-map',
    name: 'Relationship Mapping',
    category: 'understand-others',
    description: 'Map and strengthen relationships',
    purpose: 'Relationship building and maintenance',
    structure: 'map',
    icon: '❤️',
    inputs: [
      { name: 'relationships', type: 'textarea', label: 'Key relationships', required: true },
      { name: 'strength', type: 'textarea', label: 'Relationship strength (1-10)', required: true },
      { name: 'importance', type: 'textarea', label: 'Importance (1-10)', required: true },
      { name: 'actions', type: 'textarea', label: 'Actions to strengthen', required: true }
    ],
    instructions: [
      'List key relationships',
      'Assess current strength',
      'Rate importance',
      'Identify gaps',
      'Plan strengthening actions'
    ]
  },

  // ============= SECTION 4: HOW TO IMPROVE OTHERS (9 models) =============
  {
    id: 'feedback-matrix',
    name: 'Feedback Matrix',
    category: 'improve-others',
    description: 'Structure constructive feedback',
    purpose: 'Deliver balanced, actionable feedback',
    structure: 'matrix',
    icon: '💬',
    inputs: [
      { name: 'recipient', type: 'text', label: 'Who is receiving feedback?', required: true },
      { name: 'continue', type: 'textarea', label: 'What to CONTINUE?', required: true },
      { name: 'stop', type: 'textarea', label: 'What to STOP?', required: true },
      { name: 'start', type: 'textarea', label: 'What to START?', required: true },
      { name: 'more_less', type: 'textarea', label: 'Do MORE or LESS of?', required: true }
    ],
    instructions: [
      'Identify recipient',
      'List behaviors to continue',
      'Note behaviors to stop',
      'Suggest new behaviors',
      'Adjust existing behaviors'
    ]
  },
  {
    id: 'coaching-wheel',
    name: 'Coaching Wheel',
    category: 'improve-others',
    description: 'Structure coaching conversations',
    purpose: 'Effective coaching and mentoring',
    structure: 'wheel',
    icon: '🎯',
    inputs: [
      { name: 'coachee', type: 'text', label: 'Person being coached', required: true },
      { name: 'goal', type: 'textarea', label: 'Coaching goal', required: true },
      { name: 'reality', type: 'textarea', label: 'Current reality', required: true },
      { name: 'options', type: 'textarea', label: 'Available options', required: true },
      { name: 'way_forward', type: 'textarea', label: 'Way forward', required: true }
    ],
    instructions: [
      'Establish goal',
      'Explore reality',
      'Generate options',
      'Agree way forward',
      'Follow up'
    ]
  },
  {
    id: 'delegation-matrix',
    name: 'Delegation Matrix',
    category: 'improve-others',
    description: 'Decide what and how to delegate',
    purpose: 'Effective delegation and empowerment',
    structure: 'matrix-2x2',
    icon: '📋',
    inputs: [
      { name: 'tasks', type: 'textarea', label: 'Tasks to consider', required: true },
      { name: 'importance', type: 'textarea', label: 'Importance (1-5)', required: true },
      { name: 'team_capability', type: 'textarea', label: 'Team capability (1-5)', required: true },
      { name: 'delegation_plan', type: 'textarea', label: 'Delegation approach', required: true }
    ],
    instructions: [
      'List all tasks',
      'Assess importance',
      'Evaluate team capability',
      'Decide delegation level',
      'Create delegation plan'
    ]
  },
  {
    id: 'skill-will-matrix',
    name: 'Skill-Will Matrix',
    category: 'improve-others',
    description: 'Adapt leadership style to individual needs',
    purpose: 'Situational leadership',
    structure: 'matrix-2x2',
    icon: '🎓',
    inputs: [
      { name: 'person', type: 'text', label: 'Team member', required: true },
      { name: 'skill_level', type: 'range', label: 'Skill level (1-10)', min: 1, max: 10, required: true },
      { name: 'will_level', type: 'range', label: 'Will/motivation (1-10)', min: 1, max: 10, required: true },
      { name: 'approach', type: 'textarea', label: 'Leadership approach', required: true }
    ],
    instructions: [
      'Assess skill level',
      'Assess motivation',
      'Determine quadrant',
      'Apply appropriate style',
      'Monitor progress'
    ]
  },
  {
    id: 'performance-potential',
    name: 'Performance-Potential Matrix',
    category: 'improve-others',
    description: 'Assess and develop team members',
    purpose: 'Talent management and development',
    structure: 'matrix-2x2',
    icon: '📈',
    inputs: [
      { name: 'team_members', type: 'textarea', label: 'List team members', required: true },
      { name: 'performance', type: 'textarea', label: 'Current performance (1-5)', required: true },
      { name: 'potential', type: 'textarea', label: 'Future potential (1-5)', required: true },
      { name: 'development', type: 'textarea', label: 'Development plans', required: true }
    ],
    instructions: [
      'List team members',
      'Assess performance',
      'Evaluate potential',
      'Plot on matrix',
      'Create development plans'
    ]
  },
  {
    id: 'recognition-model',
    name: 'Recognition Model',
    category: 'improve-others',
    description: 'Give meaningful recognition',
    purpose: 'Effective appreciation and motivation',
    structure: 'framework',
    icon: '🏆',
    inputs: [
      { name: 'recipient', type: 'text', label: 'Person to recognize', required: true },
      { name: 'achievement', type: 'textarea', label: 'Specific achievement', required: true },
      { name: 'impact', type: 'textarea', label: 'Impact of achievement', required: true },
      { name: 'recognition_type', type: 'select', label: 'Recognition type',
        options: ['Public', 'Private', 'Written', 'Verbal', 'Reward'], required: true },
      { name: 'message', type: 'textarea', label: 'Recognition message', required: true }
    ],
    instructions: [
      'Identify achievement',
      'Understand impact',
      'Choose recognition type',
      'Craft message',
      'Deliver meaningfully'
    ]
  },
  {
    id: 'mentoring-roadmap',
    name: 'Mentoring Roadmap',
    category: 'improve-others',
    description: 'Structure mentoring relationships',
    purpose: 'Effective mentoring and development',
    structure: 'roadmap',
    icon: '🗺️',
    inputs: [
      { name: 'mentee', type: 'text', label: 'Mentee name', required: true },
      { name: 'current_state', type: 'textarea', label: 'Current state', required: true },
      { name: 'desired_state', type: 'textarea', label: 'Desired future state', required: true },
      { name: 'milestones', type: 'textarea', label: 'Key milestones', required: true },
      { name: 'support_needed', type: 'textarea', label: 'Support needed', required: true }
    ],
    instructions: [
      'Assess current state',
      'Define desired state',
      'Identify milestones',
      'Plan support',
      'Track progress'
    ]
  },
  {
    id: 'change-readiness',
    name: 'Change Readiness Assessment',
    category: 'improve-others',
    description: 'Assess and build change readiness',
    purpose: 'Change management and adoption',
    structure: 'assessment',
    icon: '🔄',
    inputs: [
      { name: 'change', type: 'text', label: 'Change initiative', required: true },
      { name: 'stakeholders', type: 'textarea', label: 'Affected stakeholders', required: true },
      { name: 'readiness', type: 'textarea', label: 'Readiness level (1-5)', required: true },
      { name: 'resistance', type: 'textarea', label: 'Sources of resistance', required: true },
      { name: 'strategy', type: 'textarea', label: 'Change strategy', required: true }
    ],
    instructions: [
      'Define the change',
      'Identify stakeholders',
      'Assess readiness',
      'Address resistance',
      'Implement strategy'
    ]
  },
  {
    id: 'team-development',
    name: 'Team Development Stages',
    category: 'improve-others',
    description: 'Guide teams through development stages',
    purpose: 'Team building and effectiveness',
    structure: 'stages',
    icon: '👥',
    inputs: [
      { name: 'team', type: 'text', label: 'Team name', required: true },
      { name: 'current_stage', type: 'select', label: 'Current stage',
        options: ['Forming', 'Storming', 'Norming', 'Performing', 'Adjourning'], required: true },
      { name: 'challenges', type: 'textarea', label: 'Current challenges', required: true },
      { name: 'actions', type: 'textarea', label: 'Development actions', required: true }
    ],
    instructions: [
      'Identify current stage',
      'Understand challenges',
      'Plan interventions',
      'Support transition',
      'Monitor progress'
    ]
  }
];

module.exports = {
  DECISION_MODELS,
  MODEL_CATEGORIES
};
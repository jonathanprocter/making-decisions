# Decision Maker Pro - Complete Edition

A comprehensive web application featuring all 50 decision-making models from "The Decision Book" by Mikael Krogerus and Roman Tschäppeler. This application helps individuals overcome decision-making overwhelm through structured thinking frameworks.

## 🚀 Features

### Complete Implementation
- ✅ **All 50 Decision Models** from The Decision Book
- ✅ **User Authentication** - Secure login and registration
- ✅ **Save Decisions** - Store and review past decisions
- ✅ **Interactive Visualizations** - Charts and matrices for each model
- ✅ **Quick Decision Helper** - AI-powered model recommendations
- ✅ **Responsive Design** - Works on all devices
- ✅ **Auto-save** - Never lose your work
- ✅ **Export Options** - Download results as HTML/JSON

### Model Categories

#### 🎯 How to Improve Yourself (15 models)
- Eisenhower Matrix - Time management
- SWOT Analysis - Strategic planning
- BCG Box - Investment evaluation
- Project Portfolio Matrix - Risk/reward balance
- Morphological Box - Creative solutions
- Pros and Cons List - Simple comparisons
- 10-10-10 Rule - Long-term perspective
- Decision Tree - Complex mapping
- Rubber Band Model - Change management
- Pareto Principle - 80/20 focus
- SMART Goals - Goal setting
- Energy Investment Model - Energy management
- Gap Analysis - Strategic planning
- Risk Assessment Matrix - Risk evaluation
- Kano Model - Feature prioritization

#### 🪞 How to Understand Yourself Better (13 models)
- Values Clarification - Core values alignment
- Wheel of Life - Life balance assessment
- Johari Window - Self-awareness
- Personal SWOT - Personal development
- Life Timeline - Life patterns
- Skills Portfolio - Career planning
- Personal Energy Audit - Energy optimization
- Role Model Analysis - Learning from others
- Comfort Zone Map - Growth planning
- Passion-Purpose Matrix - Find meaning
- Limiting Beliefs Identifier - Remove barriers
- Gratitude Mapping - Positive mindset
- Future Self Visualization - Goal setting

#### 🤝 How to Understand Others Better (13 models)
- Empathy Map - Deep understanding
- Stakeholder Analysis - Stakeholder management
- Team Dynamics Map - Team collaboration
- Conflict Resolution Matrix - Conflict management
- Communication Styles Matrix - Effective communication
- Trust Equation - Building trust
- Influence Mapping - Leverage influence
- Cultural Dimensions - Cross-cultural understanding
- Personality Types Map - Work with different personalities
- Motivation Drivers - Understand motivations
- Listening Levels - Deep listening
- Feedback Preferences Map - Effective feedback
- Relationship Mapping - Strengthen relationships

#### 🌟 How to Improve Others (9 models)
- Feedback Matrix - Constructive feedback
- Coaching Wheel - Effective coaching
- Delegation Matrix - Smart delegation
- Skill-Will Matrix - Situational leadership
- Performance-Potential Matrix - Talent management
- Recognition Model - Meaningful appreciation
- Mentoring Roadmap - Structured mentoring
- Change Readiness Assessment - Change management
- Team Development Stages - Team building

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: SQLite3
- **Authentication**: Passport.js + bcrypt
- **Frontend**: EJS templates + Tailwind CSS
- **Visualizations**: Chart.js
- **Sessions**: express-session
- **Hosting**: Ready for Replit deployment

## 📦 Installation

### For Replit (Recommended)

1. **Import to Replit**:
   - Fork this repository on Replit
   - Or import from GitHub URL

2. **Auto-setup**:
   - Replit will automatically install dependencies
   - Click "Run" to start the application

### For Local Development

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/decision-maker-pro.git
cd decision-maker-pro
```

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment variables**:
```bash
cp .env.example .env
# Edit .env with your settings
```

4. **Start the server**:
```bash
npm start
```

5. **Open in browser**:
```
http://localhost:3000
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file:
```env
PORT=3000
SESSION_SECRET=your-secret-key-here
NODE_ENV=development
```

### Database
SQLite database is created automatically on first run with tables:
- `users` - User accounts
- `decisions` - Saved decisions

## 📱 Usage

### Getting Started
1. **Browse Models**: Explore all 50 decision models by category
2. **Quick Start**: Answer questions to get model recommendations
3. **Create Account**: Sign up to save your decisions
4. **Use Models**: Fill in the forms and get instant analysis
5. **Save Progress**: Auto-saves as you work
6. **Review History**: Access past decisions from dashboard

### Key Features

#### Quick Decision Helper
- Answer 4 simple questions
- Get personalized model recommendation
- Start making better decisions immediately

#### Interactive Forms
- Dynamic input fields for each model
- Real-time validation
- Auto-save functionality
- Progress indicators

#### Visualizations
- 2x2 matrices for strategic models
- Wheel charts for balance assessments
- Timeline views for temporal decisions
- Network diagrams for relationships

#### Export Options
- Print-friendly layouts
- Download as HTML
- Export to JSON
- Share via link (coming soon)

## 🎨 Design Philosophy

The application uses a calming color palette with blue-to-purple gradients, designed to:
- Reduce decision-making anxiety
- Promote clear thinking
- Provide visual hierarchy
- Ensure accessibility

## 🚀 Deployment

### Deploy to Replit

1. **Import this repository to Replit**
2. **Click "Run"** - Replit handles everything else
3. **Your app is live!** Share the Replit URL

### Deploy to Other Platforms

The app is compatible with:
- Heroku (add Procfile: `web: node server.js`)
- Railway (automatic detection)
- Render (automatic detection)
- Any Node.js hosting platform

## 📊 API Endpoints

- `GET /` - Home page
- `GET /models` - All models
- `GET /model/:id` - Specific model
- `GET /quick-start` - Quick helper
- `POST /api/analyze` - Analyze decision
- `POST /api/decision/save` - Save decision
- `GET /api/decisions` - User's decisions
- `DELETE /api/decision/:id` - Delete decision

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is for educational purposes, based on "The Decision Book" by Mikael Krogerus and Roman Tschäppeler.

## 🙏 Acknowledgments

- **Book Authors**: Mikael Krogerus and Roman Tschäppeler
- **Framework**: Based on "The Decision Book: Fifty Models for Strategic Thinking"
- **Design**: Inspired by modern productivity tools
- **Community**: Thanks to all contributors

## 📞 Support

- **Issues**: Report bugs via GitHub Issues
- **Email**: support@decisionmakerpro.com
- **Documentation**: See `/docs` folder

## 🎯 Roadmap

- [ ] AI-powered insights
- [ ] Team collaboration features
- [ ] Mobile apps (iOS/Android)
- [ ] Advanced analytics
- [ ] Custom model creation
- [ ] API for third-party integration
- [ ] Multi-language support

---

**Ready to make better decisions?** Start using Decision Maker Pro today!

🌐 **Live Demo**: [Run on Replit](#)
📚 **Documentation**: [View Docs](#)
💬 **Community**: [Join Discussion](#)
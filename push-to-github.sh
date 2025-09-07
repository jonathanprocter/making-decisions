#!/bin/bash

#############################################
# Push to GitHub Script
# Repository: https://github.com/jonathanprocter/making-decisions.git
#############################################

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Header
echo -e "${BLUE}=========================================${NC}"
echo -e "${BLUE}   Decision Maker Pro - GitHub Upload   ${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""

# Repository URL
REPO_URL="https://github.com/jonathanprocter/making-decisions.git"
print_status "Target repository: $REPO_URL"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    print_error "Git is not installed. Please install git first."
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "server.js" ] || [ ! -f "package.json" ]; then
    print_error "This script must be run from the decision-maker-replit directory"
    exit 1
fi

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    print_status "Initializing git repository..."
    git init
    print_success "Git repository initialized"
else
    print_status "Git repository already initialized"
fi

# Create comprehensive .gitignore
print_status "Creating .gitignore file..."
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Database
database.db
*.db
*.sqlite
*.sqlite3

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# OS Files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Temporary files
tmp/
temp/
*.tmp
*.temp

# Build files
dist/
build/
*.pid
*.seed
*.pid.lock

# PM2
.pm2/
pids/

# Backup files
*.backup
*.bak
*.tar.gz
*.zip

# Test coverage
coverage/
.nyc_output/

# Replit specific (optional - remove if you want to include)
# .replit
# replit.nix
EOF
print_success ".gitignore created"

# Create README for GitHub
print_status "Creating README.md..."
cat > README.md << 'EOF'
# Decision Maker Pro 🎯

A comprehensive decision-making framework application featuring all 50 proven models from "The Decision Book" by Mikael Krogerus and Roman Tschäppeler.

![Node.js](https://img.shields.io/badge/Node.js-14%2B-green)
![License](https://img.shields.io/badge/License-MIT-blue)
![Models](https://img.shields.io/badge/Decision%20Models-50-purple)

## 🌟 Features

- **📚 All 50 Decision Models** - Complete collection organized into 4 categories
- **🔐 User Authentication** - Secure login system with bcrypt password hashing
- **💾 Data Persistence** - SQLite database for saving decisions
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **📊 Decision Tracking** - Save, edit, and review your decision history
- **🎨 Modern UI** - Clean interface with Tailwind CSS

## 🚀 Quick Start

### Deploy on Replit (Easiest)

1. **Import to Replit:**
   - Go to [Replit.com](https://replit.com)
   - Click "Create Repl" → "Import from GitHub"
   - Paste: `https://github.com/jonathanprocter/making-decisions.git`

2. **Automatic Setup:**
   ```bash
   bash setup-replit.sh
   ```
   This script will automatically:
   - Install all dependencies
   - Initialize the database
   - Add sample data
   - Start the application

3. **Manual Setup (if preferred):**
   ```bash
   npm install
   npm run setup
   npm start
   ```

### Local Development

```bash
# Clone repository
git clone https://github.com/jonathanprocter/making-decisions.git
cd making-decisions

# Install dependencies
npm install

# Set up database with sample data
npm run setup

# Start server
npm start

# Visit http://localhost:3000
```

## 🔑 Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Demo User | `demo@example.com` | `demo123` |
| Admin | `admin@example.com` | `admin123` |

## 📚 The 50 Decision Models

### How to improve myself
- SWOT Analysis
- Eisenhower Matrix
- SMART Goals
- Morphological Box
- And 10+ more...

### How to better understand myself
- Johari Window
- Flow Model
- Feedback Model
- Mountain Model
- And 10+ more...

### How to work better with others
- Team Model
- Expectation Model
- Energy Model
- And 10+ more...

### How to make better decisions
- Pro-Con List
- Decision Tree
- Risk-Return Analysis
- And 10+ more...

## 🛠️ Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **Authentication:** Passport.js, bcrypt
- **Template Engine:** EJS
- **Frontend:** Tailwind CSS, Font Awesome
- **Session Management:** express-session

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server with nodemon |
| `npm run init-db` | Initialize database schema |
| `npm run seed` | Add sample data |
| `npm run setup` | Run init-db and seed together |
| `npm run reset-db` | Reset database completely |
| `npm test` | Run application tests |

## 🗂️ Project Structure

```
making-decisions/
├── server.js           # Main application server
├── models/
│   └── all-models.js   # All 50 decision models
├── views/              # EJS templates
│   ├── layout.ejs
│   ├── index.ejs
│   ├── models.ejs
│   ├── model-detail.ejs
│   ├── dashboard.ejs
│   └── ...
├── public/             # Static assets
│   ├── css/
│   ├── js/
│   └── images/
├── scripts/            # Database scripts
│   ├── init-db.js
│   ├── seed-data.js
│   └── test-app.js
└── database.db        # SQLite database (auto-created)
```

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- Session-based authentication
- SQL injection protection
- XSS protection through EJS
- CORS configuration
- Environment variable protection

## 🌐 API Endpoints

- `GET /` - Homepage
- `GET /models` - View all models
- `GET /model/:id` - View specific model
- `GET /dashboard` - User dashboard (protected)
- `POST /api/decisions` - Save decision (protected)
- `GET /api/decisions` - Get user decisions (protected)
- `GET /api/health` - Health check

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Based on "The Decision Book" by Mikael Krogerus and Roman Tschäppeler
- Built with Node.js and Express.js
- Styled with Tailwind CSS

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

**Ready to make better decisions?** 🚀
EOF
print_success "README.md created"

# Add all files to git
print_status "Adding files to git..."
git add .
print_success "Files added to staging"

# Commit changes
print_status "Committing changes..."
COMMIT_MSG="Complete Decision Maker Pro application with all 50 models"
if [ -n "$1" ]; then
    COMMIT_MSG="$1"
fi
git commit -m "$COMMIT_MSG" || print_warning "No changes to commit"

# Check if remote already exists
if git remote | grep -q "origin"; then
    print_warning "Remote 'origin' already exists. Updating URL..."
    git remote set-url origin "$REPO_URL"
else
    print_status "Adding remote repository..."
    git remote add origin "$REPO_URL"
fi

# Set branch to main
print_status "Setting branch to main..."
git branch -M main

# Push to GitHub
echo ""
print_status "Pushing to GitHub repository..."
print_status "Repository: $REPO_URL"
echo ""
echo -e "${YELLOW}Note: You may be prompted for your GitHub credentials${NC}"
echo -e "${YELLOW}Use your GitHub username and personal access token${NC}"
echo ""

# Try to push
git push -u origin main || {
    echo ""
    print_warning "Push failed. This might be because:"
    echo "  1. The repository already has content"
    echo "  2. Authentication failed"
    echo "  3. Network issues"
    echo ""
    echo -n "Would you like to force push? This will OVERWRITE the remote repository (y/n): "
    read FORCE_PUSH
    if [ "$FORCE_PUSH" = "y" ]; then
        git push -u origin main --force && print_success "Force push successful!"
    else
        print_error "Push cancelled"
        echo ""
        echo -e "${YELLOW}To push manually later, run:${NC}"
        echo "  git push -u origin main"
        exit 1
    fi
}

# Show summary
echo ""
echo -e "${GREEN}╔═══════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║           🎉 Upload Complete! 🎉                  ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════╝${NC}"
echo ""
print_success "Repository URL: https://github.com/jonathanprocter/making-decisions"
print_success "Branch: main"
print_success "Files uploaded: $(git ls-files | wc -l) files"
echo ""
echo -e "${BLUE}╔═══════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║              📋 Next Steps                        ║${NC}"
echo -e "${BLUE}╚═══════════════════════════════════════════════════╝${NC}"
echo ""
echo "1. Go to Replit.com"
echo "2. Click 'Create Repl' → 'Import from GitHub'"
echo "3. Paste: ${GREEN}https://github.com/jonathanprocter/making-decisions.git${NC}"
echo "4. Once imported, open the Shell and run:"
echo "   ${GREEN}bash setup-replit.sh${NC}"
echo ""
echo -e "${YELLOW}The setup script will automatically:${NC}"
echo "  • Install all dependencies"
echo "  • Initialize the database"
echo "  • Add sample data"
echo "  • Start the application"
echo ""
echo -e "${CYAN}Your repository is ready for Replit! 🚀${NC}"
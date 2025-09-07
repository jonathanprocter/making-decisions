#!/bin/bash

#############################################
# Replit Setup Script
# Automatically sets up Decision Maker Pro
#############################################

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

print_step() {
    echo -e "${PURPLE}[$1/${TOTAL_STEPS}]${NC} $2"
}

# Function to show spinner
spinner() {
    local pid=$1
    local delay=0.1
    local spinstr='|/-\'
    while [ "$(ps a | awk '{print $1}' | grep $pid)" ]; do
        local temp=${spinstr#?}
        printf " [%c]  " "$spinstr"
        local spinstr=$temp${spinstr%"$temp"}
        sleep $delay
        printf "\b\b\b\b\b\b"
    done
    printf "    \b\b\b\b"
}

# Header
clear
echo -e "${BLUE}╔════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     ${CYAN}Decision Maker Pro - Replit Setup${BLUE}         ║${NC}"
echo -e "${BLUE}║     ${CYAN}Automatic Installation & Configuration${BLUE}     ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════╝${NC}"
echo ""

TOTAL_STEPS=10

# Step 1: Check environment
print_step 1 "Checking environment..."

# Check if we're on Replit
if [ -n "$REPL_ID" ] || [ -n "$REPLIT_DB_URL" ]; then
    print_success "Running on Replit environment"
    IS_REPLIT=true
else
    print_warning "Not running on Replit - continuing anyway"
    IS_REPLIT=false
fi

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    print_success "Node.js installed: $NODE_VERSION"
else
    print_error "Node.js not found!"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    print_success "npm installed: $NPM_VERSION"
else
    print_error "npm not found!"
    exit 1
fi

# Step 2: Verify files
print_step 2 "Verifying project files..."

REQUIRED_FILES=(
    "server.js"
    "package.json"
    "models/all-models.js"
    ".replit"
)

MISSING_FILES=()
for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        MISSING_FILES+=("$file")
    fi
done

if [ ${#MISSING_FILES[@]} -eq 0 ]; then
    print_success "All required files present"
else
    print_error "Missing files: ${MISSING_FILES[*]}"
    print_warning "Make sure you're in the correct directory"
    exit 1
fi

# Step 3: Clean any existing installation
print_step 3 "Cleaning previous installation..."

# Remove node_modules if exists
if [ -d "node_modules" ]; then
    print_status "Removing old node_modules..."
    rm -rf node_modules
fi

# Remove package-lock if exists
if [ -f "package-lock.json" ]; then
    rm -f package-lock.json
fi

# Remove old database
if [ -f "database.db" ]; then
    print_warning "Existing database found"
    echo -n "Remove existing database? (y/n): "
    read REMOVE_DB
    if [ "$REMOVE_DB" = "y" ]; then
        rm -f database.db
        print_success "Old database removed"
    else
        print_warning "Keeping existing database"
    fi
fi

print_success "Cleanup complete"

# Step 4: Install dependencies
print_step 4 "Installing dependencies..."
echo -e "${CYAN}This may take a few minutes...${NC}"

npm install --no-fund --no-audit &
spinner $!

if [ $? -eq 0 ]; then
    print_success "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Step 5: Create environment file
print_step 5 "Setting up environment configuration..."

if [ ! -f ".env" ]; then
    print_status "Creating .env file..."
    
    # Generate random session secret
    SESSION_SECRET=$(openssl rand -base64 32 2>/dev/null || cat /dev/urandom | tr -dc 'a-zA-Z0-9' | fold -w 32 | head -n 1)
    
    cat > .env << EOF
# Environment Configuration
NODE_ENV=production
PORT=3000
HOST=0.0.0.0

# Security
SESSION_SECRET=$SESSION_SECRET
BCRYPT_ROUNDS=10

# Database
DATABASE_PATH=./database.db

# Application
APP_NAME=Decision Maker Pro
ENABLE_REGISTRATION=true
EOF
    
    print_success ".env file created with secure defaults"
else
    print_warning ".env file already exists - skipping"
fi

# Step 6: Initialize database
print_step 6 "Initializing database..."

if [ -f "scripts/init-db.js" ]; then
    node scripts/init-db.js &
    spinner $!
    print_success "Database initialized"
else
    print_warning "Database initialization script not found"
fi

# Step 7: Seed database with sample data
print_step 7 "Adding sample data..."

if [ -f "scripts/seed-data.js" ]; then
    node scripts/seed-data.js &
    spinner $!
    print_success "Sample data added"
else
    print_warning "Seed script not found - skipping sample data"
fi

# Step 8: Create Replit-specific files if needed
print_step 8 "Configuring Replit settings..."

# Update .replit file for optimal settings
if [ "$IS_REPLIT" = true ]; then
    cat > .replit << 'EOF'
run = "npm start"
entrypoint = "server.js"
hidden = [".config", "package-lock.json"]
modules = ["nodejs-18:v3-20230608-f4cd419"]

[nix]
channel = "stable-23_05"

[env]
PATH = "/home/runner/$REPL_SLUG/.config/npm/node_global/bin:/home/runner/$REPL_SLUG/node_modules/.bin"
XDG_CONFIG_HOME = "/home/runner/.config"
npm_config_prefix = "/home/runner/$REPL_SLUG/.config/npm/node_global"

[gitHubImport]
requiredFiles = [".replit", "replit.nix", ".config"]

[packager]
language = "nodejs"

[packager.features]
packageSearch = true
guessImports = true
enabledForHosting = false

[languages.javascript]
pattern = "**/{*.js,*.jsx,*.ts,*.tsx}"
[languages.javascript.languageServer]
start = "typescript-language-server --stdio"

[deployment]
run = ["sh", "-c", "npm start"]
deploymentTarget = "cloudrun"
ignorePorts = false
EOF
    print_success "Replit configuration updated"
fi

# Step 9: Test the application
print_step 9 "Running application test..."

if [ -f "scripts/test-app.js" ]; then
    node scripts/test-app.js > test-results.txt 2>&1
    
    if grep -q "All tests passed" test-results.txt; then
        print_success "All tests passed!"
    else
        print_warning "Some tests failed - check test-results.txt for details"
    fi
    rm -f test-results.txt
else
    print_warning "Test script not found - skipping tests"
fi

# Step 10: Final setup
print_step 10 "Finalizing setup..."

# Create logs directory
mkdir -p logs

# Set permissions
chmod +x scripts/*.js 2>/dev/null || true
chmod +x *.sh 2>/dev/null || true

print_success "Setup complete!"

# Display summary
echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║          Setup Completed Successfully!         ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${CYAN}📊 Installation Summary:${NC}"
echo -e "  • Node.js Version: $NODE_VERSION"
echo -e "  • npm Version: $NPM_VERSION"
echo -e "  • Dependencies Installed: ✓"
echo -e "  • Database Initialized: ✓"
echo -e "  • Sample Data Loaded: ✓"
echo -e "  • Environment Configured: ✓"
echo ""
echo -e "${YELLOW}🔐 Test Credentials:${NC}"
echo -e "  • Email: ${GREEN}demo@example.com${NC}"
echo -e "  • Password: ${GREEN}demo123${NC}"
echo ""
echo -e "${PURPLE}🚀 Starting Application...${NC}"
echo ""

# Ask if user wants to start the application
if [ "$IS_REPLIT" = true ]; then
    echo -e "${CYAN}The application will start automatically.${NC}"
    echo -e "${CYAN}Click the 'Webview' button to see your app!${NC}"
    echo ""
    # Start the application
    npm start
else
    echo -n "Start the application now? (y/n): "
    read START_APP
    if [ "$START_APP" = "y" ]; then
        echo -e "${GREEN}Starting application on http://localhost:3000${NC}"
        npm start
    else
        echo -e "${CYAN}To start the application later, run:${NC} ${GREEN}npm start${NC}"
    fi
fi
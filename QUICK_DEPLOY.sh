#!/bin/bash

#############################################
# QUICK DEPLOY - One Command Deployment
# Repository: https://github.com/jonathanprocter/making-decisions.git
#############################################

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

clear
echo -e "${CYAN}╔═══════════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║      Decision Maker Pro - Quick Deploy           ║${NC}"
echo -e "${CYAN}║   Repository: jonathanprocter/making-decisions   ║${NC}"
echo -e "${CYAN}╚═══════════════════════════════════════════════════╝${NC}"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}Git is not installed. Please install git first.${NC}"
    exit 1
fi

echo -e "${BLUE}[1/5]${NC} Initializing git repository..."
git init

echo -e "${BLUE}[2/5]${NC} Setting up remote repository..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/jonathanprocter/making-decisions.git

echo -e "${BLUE}[3/5]${NC} Adding all files..."
git add .

echo -e "${BLUE}[4/5]${NC} Committing changes..."
git commit -m "Complete Decision Maker Pro with all 50 models" || echo "Already committed"

echo -e "${BLUE}[5/5]${NC} Setting branch to main..."
git branch -M main

echo ""
echo -e "${YELLOW}═══════════════════════════════════════════════════${NC}"
echo -e "${YELLOW}  READY TO PUSH TO GITHUB${NC}"
echo -e "${YELLOW}═══════════════════════════════════════════════════${NC}"
echo ""
echo -e "${GREEN}To push to GitHub, you'll need to authenticate.${NC}"
echo ""
echo -e "${CYAN}Option 1: Using Personal Access Token (Recommended)${NC}"
echo "1. Go to: https://github.com/settings/tokens"
echo "2. Generate new token (classic) with 'repo' scope"
echo "3. Copy the token (starts with ghp_)"
echo "4. Run: ${GREEN}git push -u origin main${NC}"
echo "5. Username: jonathanprocter"
echo "6. Password: [paste your token]"
echo ""
echo -e "${CYAN}Option 2: Using GitHub CLI${NC}"
echo "1. Install GitHub CLI: https://cli.github.com"
echo "2. Run: ${GREEN}gh auth login${NC}"
echo "3. Run: ${GREEN}git push -u origin main${NC}"
echo ""
echo -e "${CYAN}Option 3: Using SSH Key${NC}"
echo "1. Set up SSH key: https://docs.github.com/en/authentication"
echo "2. Change remote to SSH: ${GREEN}git remote set-url origin git@github.com:jonathanprocter/making-decisions.git${NC}"
echo "3. Run: ${GREEN}git push -u origin main${NC}"
echo ""
echo -e "${YELLOW}Would you like to try pushing now? (y/n)${NC}"
read -r PUSH_NOW

if [ "$PUSH_NOW" = "y" ] || [ "$PUSH_NOW" = "Y" ]; then
    echo ""
    echo -e "${CYAN}Attempting to push...${NC}"
    echo -e "${YELLOW}Enter your GitHub credentials when prompted:${NC}"
    git push -u origin main --force || {
        echo ""
        echo -e "${YELLOW}If push failed, follow the authentication steps above.${NC}"
        echo -e "${YELLOW}Then run: ${GREEN}git push -u origin main --force${NC}"
    }
fi

echo ""
echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
echo -e "${GREEN}  FILES READY FOR DEPLOYMENT${NC}"
echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
echo ""
echo "Repository: https://github.com/jonathanprocter/making-decisions"
echo "Files staged: $(git ls-files | wc -l)"
echo ""
echo -e "${CYAN}After pushing to GitHub:${NC}"
echo "1. Go to Replit.com"
echo "2. Import from: https://github.com/jonathanprocter/making-decisions.git"
echo "3. Run in Replit shell: ${GREEN}bash setup-replit.sh${NC}"
echo ""
echo -e "${GREEN}Done! 🚀${NC}"
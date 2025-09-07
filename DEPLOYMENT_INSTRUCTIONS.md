# 🚀 Deployment Instructions

## Your GitHub Repository
**Repository URL:** https://github.com/jonathanprocter/making-decisions.git

---

## Step 1: Push to GitHub (From Current Environment)

Run this command to push all files to your GitHub repository:

```bash
bash push-to-github.sh
```

This script will:
- ✅ Initialize git (if needed)
- ✅ Create .gitignore 
- ✅ Add all files
- ✅ Commit with message
- ✅ Push to your repository: `jonathanprocter/making-decisions`

### If you get authentication errors:

1. **Create a GitHub Personal Access Token:**
   - Go to GitHub → Settings → Developer settings → Personal access tokens
   - Click "Generate new token (classic)"
   - Give it a name like "Replit Push"
   - Select scopes: `repo` (full control)
   - Generate and copy the token

2. **When prompted for credentials:**
   - Username: `jonathanprocter`
   - Password: `[paste your personal access token]`

---

## Step 2: Import to Replit

1. **Go to Replit.com** and sign in

2. **Create New Repl:**
   - Click the "+" or "Create Repl" button
   - Choose "Import from GitHub"
   - Paste: `https://github.com/jonathanprocter/making-decisions.git`
   - Language will auto-detect as Node.js
   - Click "Import from GitHub"

3. **Wait for import** (usually takes 30-60 seconds)

---

## Step 3: Run Setup in Replit

Once the Repl is created and files are imported:

1. **Open the Shell** tab in Replit

2. **Run the automatic setup:**
   ```bash
   bash setup-replit.sh
   ```

3. **The script will automatically:**
   - ✅ Check environment
   - ✅ Install all npm dependencies
   - ✅ Create .env with secure defaults
   - ✅ Initialize SQLite database
   - ✅ Load sample data
   - ✅ Configure Replit settings
   - ✅ Run tests
   - ✅ Start the application

4. **Access your app:**
   - Click the "Webview" tab in Replit
   - Or open the URL shown at the top of the Repl

---

## 📝 Quick Commands Reference

### In your current environment:
```bash
# Push to GitHub
bash push-to-github.sh

# Or manually:
git add .
git commit -m "Update"
git push origin main
```

### In Replit after import:
```bash
# Automatic setup (recommended)
bash setup-replit.sh

# Or manual setup:
npm install
npm run init-db
npm run seed
npm start
```

### Test credentials:
- **Email:** demo@example.com
- **Password:** demo123

---

## 🔧 Troubleshooting

### GitHub Push Issues:

**Authentication failed:**
- Use a personal access token, not your password
- Make sure the token has `repo` scope
- Token format: `ghp_xxxxxxxxxxxx`

**Repository already exists:**
- The script will ask if you want to force push
- Type 'y' to overwrite remote repository

### Replit Issues:

**Port already in use:**
- Stop any running processes: `pkill node`
- Then run: `npm start`

**Database errors:**
- Reset database: `npm run reset-db`
- Then restart: `npm start`

**Dependencies not installing:**
- Clear cache: `rm -rf node_modules package-lock.json`
- Reinstall: `npm install`

---

## ✅ Success Indicators

You'll know everything is working when:

1. **GitHub:** Your repository shows all files at https://github.com/jonathanprocter/making-decisions
2. **Replit:** The Webview shows the Decision Maker Pro homepage
3. **Login:** You can login with demo@example.com / demo123
4. **Models:** You can see all 50 decision models
5. **Database:** You can save and retrieve decisions

---

## 📱 Features Available

Once deployed, your app includes:

- ✅ All 50 decision-making models from "The Decision Book"
- ✅ User authentication system
- ✅ SQLite database for persistence
- ✅ Responsive design for mobile/tablet
- ✅ Decision saving and tracking
- ✅ User dashboard
- ✅ Quick decision helper
- ✅ Search and filtering
- ✅ Priority and status tracking

---

## 🆘 Need Help?

If you encounter any issues:

1. Check the error message carefully
2. Run the test script: `npm test`
3. Check logs: `npm run dev` (shows detailed errors)
4. Verify all files are present
5. Make sure you're using Node.js 14+

The application has been thoroughly tested and includes all necessary files for successful deployment!

---

**Ready to deploy! 🚀** Follow the steps above and you'll have your Decision Maker Pro app running on Replit in minutes!
# ⚡ QUICK REFERENCE - MongoDB Setup

## 🔴 CURRENT PROBLEM
```
Backend Error: "Error: connect ECONNREFUSED ::1:27017"
Frontend Error: Network error when registering
Reason: MongoDB is not running
```

## 🟢 SOLUTION: Pick ONE

### Option 1: MongoDB Atlas (Cloud) ⭐ BEST
**No installation, works in 5 minutes**

```
1. https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Create account
4. Create cluster (M0 free)
5. Get connection string
6. Update backend/.env
7. Done!
```

### Option 2: Local MongoDB
**Install locally, works offline**

```
1. Download from mongodb.com/download/community
2. Run Windows .msi installer
3. Keep default settings
4. Service starts automatically
5. Verify: mongod --version
6. Done!
```

---

## 📝 CONFIGURATION

**File to edit:** `d:\course_planner\backend\.env`

**Line to change:**
```
# BEFORE:
MONGODB_URI=mongodb://localhost:27017/course_planner

# AFTER (if using Atlas):
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/course_planner?retryWrites=true&w=majority
```

**After saving:** Backend auto-restarts ✅

---

## ✅ VERIFY IT WORKS

1. **Backend terminal shows:**
   ```
   ✅ MongoDB Connected
   ✅ Server running on port 5000
   ```

2. **Frontend works:**
   - Go to http://localhost:3000
   - Try registration
   - Should succeed (no network error)

---

## 🆘 TROUBLESHOOTING

| Error | Fix |
|-------|-----|
| "ECONNREFUSED" | MongoDB not running |
| "Authentication failed" | Check password in connection string |
| "Cannot find module" | Run `npm install` |
| "Port already in use" | Another app using port, restart system |

---

## 📚 READ THESE GUIDES

- **INSTANT_FIX.md** - MongoDB Atlas setup (FASTEST)
- **QUICK_MONGODB_FIX.md** - Local MongoDB setup
- **SETUP_VERIFICATION.md** - Complete checklist
- **ACTION_PLAN.md** - Full overview

---

**Choose your option and follow the guide. Takes 5-15 minutes! 🚀**

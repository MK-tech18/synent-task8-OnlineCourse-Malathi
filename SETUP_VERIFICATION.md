# 📋 Complete Setup & Fix Checklist

## Current Issues Found ✓
- ❌ MongoDB not running (main issue)
- ✅ CORS properly configured
- ✅ API routes properly set up
- ✅ Frontend API client correctly configured
- ✅ Auth middleware properly configured

## 🔧 Complete Fix Steps

### Step 1: MongoDB Setup (Choose One)

#### ✅ FASTEST: MongoDB Atlas (Recommended)
```
Time: 5 minutes | No installation needed
```

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account (click "Try Free")
3. Create free cluster (M0 tier)
4. Get connection string
5. Copy your connection string (like: `mongodb+srv://user:pass@cluster.xxxxx.mongodb.net/course_planner?retryWrites=true&w=majority`)

#### 🔧 Alternative: Local MongoDB
```
Time: 15 minutes | Requires installation
```

1. Download: https://www.mongodb.com/try/download/community
2. Run Windows MSI installer
3. Choose "Complete Installation"
4. Check "Install as Windows Service"
5. Verify: `mongod --version` in PowerShell
6. MongoDB starts automatically as service

---

### Step 2: Update .env File

**File:** `d:\course_planner\backend\.env`

```bash
# BEFORE (current - doesn't work):
MONGODB_URI=mongodb://localhost:27017/course_planner

# AFTER (use your Atlas URI):
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/course_planner?retryWrites=true&w=majority
```

**Or if using local MongoDB, this works as-is:**
```bash
MONGODB_URI=mongodb://localhost:27017/course_planner
```

---

### Step 3: Verify Backend Restarts

Backend auto-restarts when you save `.env` (nodemon watches for changes)

**Look for this in backend terminal (tab 1):**
```
✅ MongoDB Connected: atlas-xxxxx.mongodb.net
✅ Server running on port 5000
```

**NOT this (current error):**
```
❌ Error: connect ECONNREFUSED ::1:27017
❌ [nodemon] app crashed - waiting for file changes
```

---

### Step 4: Test Backend Health

Once MongoDB is connected, test the backend:

**Option A: Use curl (PowerShell)**
```powershell
curl http://localhost:5000/api/auth/health
# Should return: {"status":"ok"}
```

**Option B: Open in browser**
```
http://localhost:5000/api/auth/health
```

---

### Step 5: Test Frontend (http://localhost:3000)

Once backend is healthy:

1. **Try Registration:**
   - Go to Register page
   - Fill in: email, password, firstName, lastName
   - Click "Register"
   - Should see: "✅ Registration successful"

2. **Check Browser Console:**
   - Open DevTools (F12)
   - Go to Console tab
   - Should NOT see: "Network errors"

3. **Check Backend Logs:**
   - Look at terminal tab 1 (backend)
   - Should see POST requests being logged
   - No errors about database

---

## ✅ Success Checklist

- [ ] MongoDB Atlas account created (or local MongoDB installed)
- [ ] Connection string copied
- [ ] `backend/.env` updated with MongoDB URI
- [ ] Backend terminal shows "MongoDB Connected"
- [ ] Frontend http://localhost:3000 loads
- [ ] Can register a new account
- [ ] No network errors in console
- [ ] Backend logs show API requests

---

## 🐛 Troubleshooting

### Issue: Still see "Error: connect ECONNREFUSED"
**Solution:**
1. Check your MongoDB URI in `.env` is correct
2. If using Atlas: Check IP whitelist includes your IP
3. Save `.env` and wait 5 seconds for auto-restart
4. Check MongoDB Atlas cluster is running (green status)

### Issue: Network error when trying to register
**Solution:**
1. Check backend terminal - is server running?
2. Open http://localhost:5000/api/auth/health in browser
3. If error: backend needs MongoDB connection
4. Complete MongoDB setup above

### Issue: "Authentication failed" from MongoDB
**Solution:**
1. Check username/password in connection string
2. For Atlas: ensure credentials match your account
3. Spaces and special characters matter - copy exactly!

### Issue: Frontend loads but API calls fail (404)
**Solution:**
1. Check frontend .env: `REACT_APP_API_BASE_URL=http://localhost:5000/api`
2. Check backend is running on port 5000
3. Check no routes are misspelled
4. Check backend console for route registration logs

### Issue: "Database doesn't exist"
**Solution:** 
- Don't worry! MongoDB creates databases automatically on first write
- Register a user and database will be created automatically

---

## 📊 System Status Check

Run these commands in PowerShell to verify setup:

```powershell
# Check Node is working
node --version

# Check npm is working
npm --version

# Check backend is responding
curl http://localhost:5000/api/auth/health

# Check frontend is accessible
curl http://localhost:3000
```

---

## 🚀 Final Verification

**Everything is working when:**

1. Backend terminal shows:
   ```
   MongoDB Connected: your-cluster.mongodb.net
   Server running on port 5000
   ```

2. Frontend loads at: http://localhost:3000

3. Can register and login without errors

4. Dashboard shows after login

---

## 📞 Need Help?

If still having issues:

1. **Check this file:** `QUICK_MONGODB_FIX.md` (5-minute setup)
2. **Check error messages** in both terminals
3. **Check browser console** (F12) for specific errors
4. **Check backend logs** - they show actual database errors

---

## ⚡ Quick Commands

**Restart backend:** Press `Ctrl+C` in terminal, then `npm run dev`

**Reset everything:** 
```powershell
npm run install:all  # Reinstall dependencies
npm run dev           # Start fresh
```

**Clear browser data:**
- Open DevTools (F12)
- Application tab
- Clear localStorage
- Refresh page

---

**Status:** Ready to fix! Follow steps above and you'll be running in 5-10 minutes. 🚀

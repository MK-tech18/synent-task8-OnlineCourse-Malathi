# 🚀 Quick MongoDB Setup - 5 Minutes

## ⚡ FASTEST Solution: MongoDB Atlas (Cloud)

### Step 1: Create Free Account (2 min)
1. Go to: https://www.mongodb.com/cloud/atlas
2. Click **"Try Free"** button
3. Enter your email and create password
4. Click "Create Account"
5. Verify your email

### Step 2: Create Cluster (3 min)
1. You'll be at MongoDB Atlas dashboard
2. Click **"Create"** (or "Create a Deployment")
3. Choose **"M0 Free"** (always free tier)
4. Select nearest region
5. Click **"Create Cluster"**
6. **Wait 5-10 minutes** for cluster to be ready

### Step 3: Get Connection String (1 min)
1. Once cluster is ready, click **"Connect"** button
2. Click **"Connect your application"**
3. Under "Driver" select: **Node.js** + **latest version**
4. You'll see a connection string like:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **Copy this string** (with your actual password)

### Step 4: Update .env File (30 sec)
1. Open: `d:\course_planner\backend\.env`
2. Find line: `MONGODB_URI=mongodb://localhost:27017/course_planner`
3. Replace with your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/course_planner?retryWrites=true&w=majority
   ```
4. Save file

### Step 5: Backend Auto-Reconnects (30 sec)
- Backend watches for file changes
- It will auto-restart and connect to MongoDB
- Watch the terminal for: ✅ **MongoDB Connected**

---

## 🔧 Alternative: Local MongoDB (More Complex)

If you prefer local MongoDB instead:

1. **Download:** https://www.mongodb.com/try/download/community
2. **Run installer** (Windows .msi)
3. **Keep default settings**
4. **Check:** "Install MongoDB as a Service"
5. **Finish**
6. **Verify:** Run in PowerShell: `mongod --version`
7. **Restart backend** (press Ctrl+C and run `npm run dev` again)

---

## ✅ How to Know It's Working

Look at the backend terminal (first tab), you should see:

```
✅ MongoDB Connected: localhost
✅ Server running on port 5000
```

Instead of current error:
```
❌ Error: connect ECONNREFUSED
```

---

## 🎯 Recommended Path

**Use MongoDB Atlas** - It's:
- ✅ Free forever for development
- ✅ No installation needed
- ✅ Works from anywhere
- ✅ Takes 5 minutes
- ✅ No local resources used

---

## 🚦 Next Steps

1. **Go to MongoDB Atlas** (5 min setup above)
2. **Update backend/.env** with your connection string
3. **Backend auto-restarts**
4. **Try registration again**

Still having issues? Check the troubleshooting section below.

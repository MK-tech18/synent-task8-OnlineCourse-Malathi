# MongoDB Setup Guide for Course Planner LMS

## Current Status
✅ Backend: Running on port 5000 (waiting for MongoDB)
✅ Frontend: Running on port 3000 (ready to use)
❌ Database: MongoDB not found (needs setup)

## Options to Fix

### Option 1: Use MongoDB Atlas (Recommended - Quick & Free)
**Best for:** Testing and development without local installation

1. **Create free account:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Try Free"
   - Sign up with email

2. **Create a cluster:**
   - Click "Create" (you get 1 free shared cluster)
   - Choose cloud provider (AWS, Google Cloud, or Azure)
   - Choose nearest region
   - Click "Create Cluster"
   - Wait 5-10 minutes for creation

3. **Get connection string:**
   - Go to "Database" section
   - Click "Connect"
   - Select "Connect your application"
   - Copy connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/course_planner`)

4. **Update .env file:**
   ```bash
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/course_planner?retryWrites=true&w=majority
   ```

5. **Restart backend:**
   - Backend will automatically reconnect
   - Should see: "✓ Database connected successfully"

---

### Option 2: Install MongoDB Community Edition (Local)

**For Windows:**

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select Version: Latest (7.0 or higher)
   - Select OS: Windows (64-bit)
   - Click "Download"

2. **Install MongoDB:**
   - Run the `.msi` installer
   - Choose "Complete" installation
   - Keep default options
   - **Important:** Check "Install MongoDB as a Service"
   - Finish installation

3. **Verify installation:**
   ```powershell
   mongod --version
   ```
   Should show version number

4. **Start MongoDB Service:**
   ```powershell
   # Windows Service should start automatically
   # Or manually:
   net start MongoDB
   ```

5. **Verify connection:**
   ```powershell
   mongosh  # or mongo (depending on version)
   ```
   You should see a MongoDB prompt

6. **Restart backend:**
   - Backend will automatically reconnect
   - Should see: "✓ Database connected successfully"

---

### Option 3: Use Docker (If Docker Daemon is running)

```powershell
# Start Docker Desktop first, then:
docker run -d --name course_planner_mongo `
  -p 27017:27017 `
  -e MONGO_INITDB_DATABASE=course_planner `
  mongo:7.0

# Verify:
docker ps
# Should show 'course_planner_mongo' running
```

---

## How to Check Backend Status

Monitor the backend terminal for this message:
```
✓ Database connected successfully
✓ Server running on port 5000
```

Or check manually:
```powershell
curl http://localhost:5000/api/auth/health
# Should return: {"status": "ok"}
```

---

## Quick Fix Steps

1. **Choose your option above** (Atlas is fastest)
2. **Get MongoDB URI**
3. **Edit `backend/.env`:**
   - Replace `MONGODB_URI` with your connection string
4. **Backend auto-reloads** (via nodemon)
5. **Check backend logs** for success message

---

## Troubleshooting

### "Error: connect ECONNREFUSED"
- MongoDB is not running or not accessible
- Check your connection string in .env
- Make sure MongoDB is running

### "Authentication failed"
- Check username/password in MongoDB URI
- Make sure you've added your IP to MongoDB Atlas whitelist (if using cloud)

### "Database not created"
- MongoDB automatically creates the database on first write
- No manual creation needed

### Windows Firewall Issues
- Allow MongoDB through Windows Firewall
- Or disable firewall (development only!)

---

## After MongoDB Setup

Once MongoDB is running and connected:

1. **Backend should show:**
   ```
   ✓ Database connected successfully
   ✓ Server running on port 5000
   ```

2. **Frontend is already running:**
   - Visit http://localhost:3000
   - Register as a new student
   - Login to explore

3. **Test the application:**
   - Create a course (as instructor)
   - Enroll in a course (as student)
   - View progress tracking

---

## Next Steps

1. Setup MongoDB (choose Option 1, 2, or 3)
2. Update MONGODB_URI in `backend/.env`
3. Backend will auto-reload
4. Visit http://localhost:3000

Questions? Check the logs in the terminal for specific error messages.

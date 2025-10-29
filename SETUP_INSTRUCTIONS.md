# Quick Setup Instructions for OTP Fix

## Issue
- Frontend connecting to port 4000
- MongoDB not connected
- OTP not sending

## Quick Fix

### Step 1: Create backend/.env file

Create a file named `.env` in the `backend` folder with this content:

```env
MONGO_URL=mongodb://localhost:27017/medical-shop
JWT_SECRET=your-super-secret-jwt-key-12345
OTP_PROVIDER=mock
PORT=4000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001,http://localhost:5173
```

### Step 2: Start MongoDB

Make sure MongoDB is running on your system. If not installed:

**Option A: Install MongoDB locally**
- Download from https://www.mongodb.com/try/download/community
- Install and start the service

**Option B: Use Docker (Recommended)**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### Step 3: Restart Backend

Stop the current backend (Ctrl+C) and restart:

```bash
cd backend
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 4000
```

### Step 4: Test OTP

1. Go to http://localhost:3001
2. Click Login
3. Enter phone number: `9876543210`
4. Click "Send OTP"
5. Check backend terminal - you'll see the OTP in console

Example console output:
```
============================================================
📱 MOCK SMS (Development Mode)
============================================================
To: +919876543210
Message: Your MediShop OTP is 123456. Valid for 5 minutes.
============================================================
```

6. Enter that OTP on the frontend
7. You're logged in! ✅

## Troubleshooting

### MongoDB not connecting?
Check if MongoDB is running:
```bash
# Windows
Get-Service MongoDB

# Or try to connect
mongosh
```

### Port 4000 already in use?
Change PORT in backend/.env to something else like 4001

### Still getting "Failed to fetch"?
1. Make sure backend is running on port 4000
2. Check CORS settings in backend/src/index.js
3. Try opening http://localhost:4000/health in browser

## Ready to Test!

Once MongoDB is running and backend is started, OTP will work perfectly! 🎉




# 🚀 How to Start MediShop Application

## ⚠️ Important: Always Run from Correct Directories!

Your project has **two separate applications** that need to run simultaneously:
1. **Backend** (API server) - Port 4000
2. **Frontend** (React app) - Port 5173

---

## ✅ Method 1: Using Two Terminals (Recommended)

### **Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Expected Output:**
```
✅ MongoDB Connected
🚀 Server running on port 4000
```

---

### **Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## ✅ Method 2: Using PowerShell Background Jobs

**From project root:**

```powershell
# Start backend in background
Start-Job -ScriptBlock { cd C:\Users\Asus\OneDrive\Desktop\medical\backend; npm start }

# Start frontend in background
Start-Job -ScriptBlock { cd C:\Users\Asus\OneDrive\Desktop\medical\frontend; npm run dev }

# View running jobs
Get-Job

# View job output
Receive-Job -Id 1  # Backend
Receive-Job -Id 2  # Frontend
```

---

## ✅ Method 3: Using Windows Terminal (Split Panes)

1. Open Windows Terminal
2. Split pane (Ctrl + Shift + D)
3. **Left pane:** `cd backend && npm start`
4. **Right pane:** `cd frontend && npm run dev`

---

## 🌐 Access Your Application

Once both servers are running:

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:4000/api
- **Products Page:** http://localhost:5173/products

---

## ❌ Common Errors & Solutions

### **Error: "Error loading products. Please try again."**

**Cause:** Backend not running or frontend can't connect

**Solution:**
1. Check backend is running on port 4000
2. Check frontend .env has correct API URL:
   ```env
   VITE_API_BASE_URL=http://localhost:4000/api
   ```
3. Open browser console (F12) to see exact error

---

### **Error: "ENOENT: no such file or directory, open package.json"**

**Cause:** Running npm commands from wrong directory

**Solution:**
- ❌ Don't run from: `C:\Users\Asus\OneDrive\Desktop\medical\`
- ✅ Run from: `C:\Users\Asus\OneDrive\Desktop\medical\backend\`
- ✅ Or from: `C:\Users\Asus\OneDrive\Desktop\medical\frontend\`

---

### **Error: "Port 4000 already in use"**

**Cause:** Backend already running

**Solution:**
```powershell
# Find process using port 4000
netstat -ano | findstr :4000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or just use a different terminal
```

---

### **Error: "MongoDB connection failed"**

**Cause:** MongoDB not running or wrong connection string

**Solution:**
1. Check `.env` file in backend:
   ```env
   MONGO_URL=mongodb://localhost:27017/medical-shop
   # OR
   MONGODB_URI=mongodb+srv://...
   ```
2. If using local MongoDB, make sure it's running
3. If using MongoDB Atlas, check credentials

---

## 🔄 Stopping the Servers

### **If running in terminals:**
- Press `Ctrl + C` in each terminal

### **If running as background jobs:**
```powershell
# List all jobs
Get-Job

# Stop all jobs
Get-Job | Stop-Job

# Remove all jobs
Get-Job | Remove-Job
```

---

## 📝 Quick Start Checklist

Before starting:
- [ ] MongoDB is running (local) or Atlas URI is configured
- [ ] Backend `.env` file exists with correct values
- [ ] Frontend `.env` file exists with API URL
- [ ] Node modules installed in both folders (`npm install`)

To start:
- [ ] Open Terminal 1, run `cd backend && npm start`
- [ ] Open Terminal 2, run `cd frontend && npm run dev`
- [ ] Open browser to http://localhost:5173
- [ ] Check products page works

---

## 🛠️ Development Workflow

### **Making Changes:**

1. **Backend Changes** (API, routes, models):
   - Edit files in `backend/` folder
   - Server auto-restarts (if using nodemon)
   - Or manually restart: Ctrl+C then `npm start`

2. **Frontend Changes** (UI, components):
   - Edit files in `frontend/src/` folder
   - Browser auto-refreshes (Vite HMR)
   - No need to restart server

---

## 🔍 Debugging

### **Check Backend Status:**
```bash
curl http://localhost:4000/api/products
```

**Expected:** JSON response with products

---

### **Check Frontend Console:**
1. Open browser (Chrome/Edge)
2. Press F12 (Developer Tools)
3. Go to Console tab
4. Look for errors in red

---

### **Check Network Requests:**
1. F12 → Network tab
2. Refresh page
3. Look for `/api/products` request
4. Check status (should be 200)
5. Check response data

---

## 📚 Useful Commands

```bash
# Check if ports are in use
netstat -ano | findstr :4000  # Backend
netstat -ano | findstr :5173  # Frontend

# View backend logs (if running in background)
cd backend
npm start  # See live logs

# Clear node modules and reinstall
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install

# Reset database with products
cd backend
node scripts/add-products.js
```

---

## 🎯 Current Status (After My Fix)

✅ **Backend:** Started on port 4000
✅ **Frontend:** Started on port 5173
✅ **Products:** 16 products in database
✅ **API:** Ready to serve data

**You can now:**
1. Open http://localhost:5173/products
2. See all 16 products
3. Filter by category
4. Search products
5. Add to cart

---

## 💡 Pro Tips

1. **Use VS Code integrated terminal** - Split panes easily
2. **Keep both servers running** - Don't close terminals
3. **Check console first** - Most errors show there
4. **Use Postman** - Test API endpoints directly
5. **MongoDB Compass** - View database visually

---

## 📞 Still Having Issues?

1. Check both servers are running (see terminals)
2. Check browser console for errors (F12)
3. Verify `.env` files are configured
4. Try restarting both servers
5. Check MongoDB is connected

---

**🎉 Your application should now be running successfully!**

Visit: http://localhost:5173/products



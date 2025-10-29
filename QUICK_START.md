# ⚡ Quick Start Guide - MediShop

## 🚀 Start Servers (Simple Method)

### **Option 1: Two Separate Terminals (Recommended)**

**Terminal 1:**
```bash
cd backend
npm start
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

**Then open:** http://localhost:5173/products (or whatever port Vite shows)

---

## 🔧 If You Get Port Conflicts

### **Port 4000 Already in Use (Backend)**

```powershell
# Find process using port 4000
netstat -ano | findstr :4000

# Kill it (replace PID with the number you see)
taskkill /PID <PID> /F

# Then restart backend
cd backend
npm start
```

### **Quick Command (All-in-One)**
```powershell
# Kill whatever is on port 4000 and start backend
$pid = (Get-NetTCPConnection -LocalPort 4000 -ErrorAction SilentlyContinue).OwningProcess
if ($pid) { taskkill /PID $pid /F }
cd backend
npm start
```

---

## 📱 Current Running Ports

- **Backend:** http://localhost:4000
- **Frontend:** http://localhost:3001 (Vite auto-selected)
- **Products Page:** http://localhost:3001/products

---

## ✅ Health Check

**Test Backend:**
```bash
curl http://localhost:4000/api/products
```

**Should return:** JSON with 16 products

**Test Frontend:**
Open browser: http://localhost:3001/products

**Should show:** Product grid with images

---

## 🛑 Stop Servers

**In each terminal:**
- Press `Ctrl + C`

**Or kill all Node processes:**
```powershell
taskkill /F /IM node.exe
```

---

## 📝 Before Starting Each Time

1. ✅ Make sure no other instances are running
2. ✅ Open two separate terminals
3. ✅ Navigate to correct directories (backend / frontend)
4. ✅ Start backend first, then frontend

---

## 🆘 Common Errors

### "Error loading products"
- ❌ Backend not running
- ✅ Start backend: `cd backend && npm start`

### "EADDRINUSE" 
- ❌ Port already in use
- ✅ Kill process and restart (see above)

### "Cannot find package.json"
- ❌ Wrong directory
- ✅ Navigate to `backend/` or `frontend/`

### Frontend on unexpected port (3001, 3002, etc.)
- ℹ️ Normal! Vite auto-finds available port
- ✅ Just use whatever port Vite shows

---

## 🎯 Your App Right Now

- ✅ Backend: Running on port 4000
- ✅ Frontend: Running on port 3001
- ✅ 16 Products loaded in database
- ✅ Ready to use!

**Open:** http://localhost:3001/products

---

## 💡 Pro Tips

1. **Use VS Code Split Terminal** - Run both in one window
2. **Keep terminals open** - Don't close between sessions
3. **Check console first** - F12 in browser for errors
4. **Bookmark the ports** - Save time

---

**Need help?** Check `START_APP.md` for detailed guide.



# OTP Fix Instructions

## Problem
OTP was not being sent and showing "fetch failed" error.

## Solution Applied
Updated the backend server to use the proper OTP service with the following fixes:

### 1. Updated `backend/server.js`
Changed the auth route from:
```javascript
app.use('/api/auth', require('./routes/auth'))
```
To:
```javascript
app.use('/api/auth', require('./src/routes/auth'))
```

### 2. Environment Configuration

You need to create a `.env` file in the `backend` folder with:

```env
# MongoDB Database
MONGODB_URI=mongodb://localhost:27017/medical-shop

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# OTP Provider (twilio | msg91 | mock)
OTP_PROVIDER=mock

# Frontend URL
FRONTEND_URL=http://localhost:3001

# Server Port
PORT=5000

# Environment
NODE_ENV=development
```

### 3. Frontend Environment
Update `frontend/.env` to point to the correct backend port:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## How to Use

1. **Start MongoDB** (if not running):
   ```bash
   # MongoDB should be running on localhost:27017
   ```

2. **Start Backend**:
   ```bash
   cd backend
   npm start
   ```

3. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

## OTP Provider Modes

### Development Mode (Mock)
Currently set to `mock` which logs OTP to console.
Check the backend terminal to see the OTP that's sent.

Example console output:
```
============================================================
📱 MOCK SMS (Development Mode)
============================================================
To: +919876543210
Message: Your MediShop OTP is 123456. Valid for 5 minutes. Do not share with anyone.
============================================================
```

### Production Mode (Twilio or MSG91)
To use real SMS:

1. **For Twilio**:
   ```env
   OTP_PROVIDER=twilio
   TWILIO_ACCOUNT_SID=your_account_sid
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_FROM=+1234567890
   ```

2. **For MSG91**:
   ```env
   OTP_PROVIDER=msg91
   MSG91_API_KEY=your_api_key
   MSG91_SENDER=MEDISP
   ```

## Testing

1. Open http://localhost:3001
2. Go to Login page
3. Enter phone number (10 digits)
4. Click "Send OTP"
5. Check backend terminal console for the OTP
6. Enter the OTP on the frontend
7. You should be logged in successfully

## Troubleshooting

- **"Failed to fetch"**: Check if backend is running on port 5000
- **OTP not appearing**: Check backend console output
- **MongoDB connection error**: Make sure MongoDB is running
- **Port already in use**: Change PORT in .env file




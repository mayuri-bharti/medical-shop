# Simplified Medical Shop App

## Overview

The app has been simplified to show only two main features:
1. **Login with OTP** - Phone number authentication
2. **Prescription Upload** - Upload prescription files (protected by login)

## Routes

### Public Routes
- `/login` - Enter phone number and send OTP
- `/verify` - Verify OTP code

### Protected Routes
- `/prescription` - Upload prescription files (requires authentication)

## User Flow

1. User visits `/login` (or redirected from root `/`)
2. Enter phone number (10 digits)
3. Click "Send OTP"
4. Get redirected to `/verify?phone=xxxxx`
5. Enter 6-digit OTP received
6. On successful verification:
   - JWT token stored in sessionStorage
   - Redirected to `/prescription`
7. Upload prescription file (PDF, JPG, PNG)
8. Success confirmation shown

## File Structure

```
frontend/src/
├── App.jsx                        # Main router (simplified)
├── pages/
│   ├── Login.jsx                  # Phone input + OTP send
│   ├── VerifyOtp.jsx              # OTP verification
│   └── PrescriptionUpload.jsx     # File upload (NEW)
├── components/
│   └── ProtectedRoute.jsx         # Auth guard
└── lib/
    └── api.js                     # API helper functions
```

## Removed/Hidden Features

- Home page
- Products listing
- Cart
- Orders
- Dashboard
- Profile
- Admin panel
- Other pages (hidden from routing)

## Authentication Flow

1. **Send OTP:**
   ```javascript
   POST /api/auth/send-otp
   { phone: "9876543210" }
   ```

2. **Verify OTP:**
   ```javascript
   POST /api/auth/verify-otp
   { phone: "9876543210", otp: "123456" }
   Response: { accessToken, user }
   ```

3. **Store Token:**
   - Access token stored in `sessionStorage`
   - Protected routes check for token

4. **Upload Prescription:**
   ```javascript
   POST /api/prescriptions
   FormData { prescription: File }
   Headers: { Authorization: Bearer <token> }
   ```

## UI Design

- Clean, card-centered layout
- Gradient backgrounds
- Consistent color scheme (Indigo/Blue)
- Responsive design
- Toast notifications
- Loading states
- Error handling

## API Endpoints Used

### Auth
- `POST /api/auth/send-otp` - Send OTP
- `POST /api/auth/verify-otp` - Verify OTP

### Prescriptions
- `POST /api/prescriptions` - Upload prescription (protected)

## Testing

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Visit: http://localhost:5173
4. Use test phone: `9876543210`
5. OTP will be shown in backend console/logs

## Environment Variables

**Frontend (.env):**
```bash
VITE_API_BASE_URL=http://localhost:4000/api
```

**Backend (.env):**
```bash
MONGO_URL=mongodb://localhost:27017/medshop
JWT_SECRET=your-secret
OTP_PROVIDER=mock  # or twilio/msg91
```

## Notes

- Backend remains unchanged
- All existing API endpoints still work
- Only frontend routing simplified
- Clean, focused user experience
- Easy to extend with more features later







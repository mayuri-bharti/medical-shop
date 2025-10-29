# How to Send Real SMS via Twilio

## Step 1: Sign up for Twilio (Free Trial)

1. Go to https://www.twilio.com/try-twilio
2. Sign up for a free account
3. Verify your email and phone number
4. You'll get $15.50 free trial credit (enough for testing)

## Step 2: Get Your Twilio Credentials

1. Login to Twilio Console: https://console.twilio.com
2. Go to the main dashboard
3. You'll see:
   - **Account SID** (starts with `AC...`)
   - **Auth Token** (click "View" to see it)

4. Get a Phone Number:
   - Go to "Phone Numbers" → "Manage" → "Buy a number"
   - Choose a number (trial accounts can only send to verified numbers)
   - Note the phone number (will be like +1234567890)

## Step 3: Update Backend Configuration

Edit `backend/.env` file and add your Twilio credentials:

```env
OTP_PROVIDER=twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_FROM=+1234567890
```

## Step 4: Restart Backend

```bash
# Stop backend (Ctrl+C in the terminal)
cd backend
npm start
```

## Step 5: Test

1. Go to http://localhost:3001/login
2. Enter phone number: 9022896203
3. Click "Send OTP"
4. You'll receive actual SMS! 📱

## Important Notes

### Trial Account Limitations:
- Can only send SMS to verified phone numbers
- To verify a number: Twilio Console → Phone Numbers → Verified Caller IDs
- Add your phone number there to receive SMS

### Production Ready:
- When upgrading from trial, remove the verified number restriction
- You'll pay per SMS (very affordable)
- Can send to any number worldwide

## Alternative: Use MSG91 (India-focused)

If you're in India, MSG91 might be cheaper:

1. Sign up: https://msg91.com/
2. Get API key from dashboard
3. Update `.env`:
```env
OTP_PROVIDER=msg91
MSG91_API_KEY=your_api_key
MSG91_SENDER=MEDISP
```

## Without SMS Service (Keep Mock Mode)

If you don't want to set up SMS right now, just check the backend console for the OTP. It works perfectly for development and testing!




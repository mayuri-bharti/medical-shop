# How to Send Real SMS OTP to Users

## Current Status
Right now, OTP is in **MOCK mode** - it only prints to console, doesn't send SMS.

## Option 1: Setup Twilio (Recommended - Free Trial)

### Quick Steps:
1. **Sign up** at https://www.twilio.com/try-twilio
2. **Get credentials** from https://console.twilio.com:
   - Account SID
   - Auth Token
   - Phone Number (+1XXXXXXXXXX format)
3. **Edit** `backend/.env` file:
   ```env
   OTP_PROVIDER=twilio
   TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxx
   TWILIO_AUTH_TOKEN=your_auth_token_here
   TWILIO_FROM=+1234567890
   ```
4. **Restart backend**: Stop (Ctrl+C) and run `npm start` again
5. **Verify your number** in Twilio console (Trial accounts only)

### Test it:
- Go to http://localhost:3001/login
- Enter phone: 9022896203
- Click Send OTP
- You'll receive real SMS! 📱

---

## Option 2: Setup MSG91 (India - Cheaper)

1. **Sign up** at https://msg91.com/
2. **Get API key** from dashboard
3. **Edit** `backend/.env`:
   ```env
   OTP_PROVIDER=msg91
   MSG91_API_KEY=your_api_key_here
   MSG91_SENDER=MEDISP
   ```
4. **Restart backend**

---

## Option 3: Keep Mock Mode (Development)

If you want to keep testing without SMS:
- Just check the backend console terminal for the OTP
- Current OTP: **481465** (for phone 9022896203)

Example output:
```
============================================================
📱 MOCK SMS (Development Mode)
============================================================
To: 9022896203
Message: Your MediShop OTP is 481465. Valid for 5 minutes.
============================================================
```

---

## Which Option to Choose?

| Option | Cost | Setup Time | Real SMS |
|--------|------|------------|----------|
| Mock Mode | Free | 0 | No (console only) |
| Twilio Trial | Free ($15 credit) | 5 min | Yes (limited to verified #s) |
| MSG91 | ~₹0.30/SMS | 10 min | Yes (any number) |

**Recommendation**: Use **Twilio** for testing (free trial). Switch to MSG91 for production in India.

液压




#!/bin/bash

# Quick API Test Script
# Set your API base URL
API_BASE=${VITE_API_BASE_URL:-http://localhost:4000/api}

# Test phone
PHONE="9876543210"

echo "Testing Medical Shop API"
echo "======================="
echo ""

# 1. Send OTP
echo "[1] Send OTP"
curl -X POST "$API_BASE/auth/send-otp" \
  -H "Content-Type: application/json" \
  -d "{\"phone\":\"$PHONE\"}"

echo ""
echo ""

# 2. Verify OTP (replace 123456 with actual OTP)
echo "[2] Verify OTP"
echo "Enter OTP: "
read OTP

curl -X POST "$API_BASE/auth/verify-otp" \
  -H "Content-Type: application/json" \
  -d "{\"phone\":\"$PHONE\",\"otp\":\"$OTP\"}"

echo ""
echo ""

# Save access token
echo "Copy and set the accessToken:"
echo "export ACCESS_TOKEN='<token>'"

echo ""
echo "[3] Get Current User"
echo "Enter Access Token: "
read TOKEN

curl -X GET "$API_BASE/auth/me" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"

echo ""
echo "Done!"







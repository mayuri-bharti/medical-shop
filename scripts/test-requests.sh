#!/bin/bash

# API Test Requests for Medical Shop
# Usage: 
#   export VITE_API_BASE_URL=http://localhost:4000/api
#   bash scripts/test-requests.sh

# Set default API base URL if not provided
API_BASE=${VITE_API_BASE_URL:-http://localhost:4000/api}

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Medical Shop API Test Requests${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo "API Base URL: $API_BASE"
echo ""

# Test phone number (replace with your test number)
PHONE="9876543210"

# ============================================================
# 1. SEND OTP
# ============================================================
echo -e "${GREEN}[1] Testing: Send OTP${NC}"
echo "Endpoint: POST $API_BASE/auth/send-otp"
echo ""

curl -X POST "$API_BASE/auth/send-otp" \
  -H "Content-Type: application/json" \
  -d "{\"phone\":\"$PHONE\"}" \
  -w "\nHTTP Status: %{http_code}\n" \
  -v

echo -e "\n${YELLOW}Expected Response (200 OK):${NC}"
echo '{
  "success": true,
  "message": "OTP sent successfully",
  "data": {
    "resendCooldown": "2024-01-15T10:30:00.000Z",
    "otp": "123456"
  }
}'

echo ""
echo -e "${YELLOW}If rate limited (429):${NC}"
echo '{
  "success": false,
  "message": "Too many requests. Please try again later."
}'
echo ""

# ============================================================
# 2. VERIFY OTP
# ============================================================
echo -e "${GREEN}[2] Testing: Verify OTP${NC}"
echo "Endpoint: POST $API_BASE/auth/verify-otp"
echo ""
echo -e "${YELLOW}Note: Replace '123456' with actual OTP received${NC}"
echo ""

read -p "Enter the OTP: " OTP

curl -X POST "$API_BASE/auth/verify-otp" \
  -H "Content-Type: application/json" \
  -d "{\"phone\":\"$PHONE\",\"otp\":\"$OTP\"}" \
  -w "\nHTTP Status: %{http_code}\n" \
  -v

echo -e "\n${YELLOW}Expected Response (200 OK):${NC}"
echo '{
  "success": true,
  "message": "OTP verified successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "user_id",
      "phone": "9876543210",
      "name": null,
      "email": null,
      "role": "USER",
      "isVerified": true
    }
  }
}'

echo ""
echo -e "${YELLOW}If invalid OTP (400 Bad Request):${NC}"
echo '{
  "success": false,
  "message": "Invalid OTP. X attempt(s) remaining.",
  "attemptsLeft": 4
}'

echo ""
echo -e "${YELLOW}If expired OTP (410 Gone):${NC}"
echo '{
  "success": false,
  "message": "OTP not found or expired. Please request a new OTP."
}'

echo ""
echo -e "${YELLOW}If too many failed attempts (403 Forbidden):${NC}"
echo '{
  "success": false,
  "message": "Too many failed attempts. Account locked for 15 minutes."
}'

echo ""

# Save access token if response is successful
echo -e "${YELLOW}Please copy the accessToken from the response above and set it:${NC}"
echo -e "${YELLOW}export ACCESS_TOKEN='your-access-token-here'${NC}"
echo ""

# ============================================================
# 3. GET CURRENT USER
# ============================================================
echo -e "${GREEN}[3] Testing: Get Current User (Protected Route)${NC}"
echo "Endpoint: GET $API_BASE/auth/me"
echo ""

if [ -z "$ACCESS_TOKEN" ]; then
  echo -e "${RED}ACCESS_TOKEN not set. Setting default test token...${NC}"
  echo -e "${YELLOW}Please replace with actual token from step 2${NC}"
  ACCESS_TOKEN="your-token-here"
fi

curl -X GET "$API_BASE/auth/me" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -w "\nHTTP Status: %{http_code}\n" \
  -v

echo -e "\n${YELLOW}Expected Response (200 OK):${NC}"
echo '{
  "success": true,
  "data": {
    "user": {
      "_id": "user_id",
      "phone": "9876543210",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER",
      "isVerified": true
    }
  }
}'

echo ""
echo -e "${YELLOW}If unauthorized (401):${NC}"
echo '{
  "success": false,
  "message": "Access denied. No valid token provided."
}'

echo ""

# ============================================================
# 4. REFRESH TOKEN
# ============================================================
echo -e "${GREEN}[4] Testing: Refresh Access Token${NC}"
echo "Endpoint: POST $API_BASE/auth/refresh"
echo ""

if [ -z "$REFRESH_TOKEN" ]; then
  echo -e "${YELLOW}Using refresh token from step 2. Enter refresh token:${NC}"
  read -p "Refresh Token: " REFRESH_TOKEN
fi

curl -X POST "$API_BASE/auth/refresh" \
  -H "Content-Type: application/json" \
  -d "{\"refreshToken\":\"$REFRESH_TOKEN\"}" \
  -w "\nHTTP Status: %{http_code}\n" \
  -v

echo -e "\n${YELLOW}Expected Response (200 OK):${NC}"
echo '{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}'

echo ""
echo -e "${YELLOW}If invalid token (401):${NC}"
echo '{
  "success": false,
  "message": "Invalid refresh token"
}'

echo ""

# ============================================================
# 5. GET PRODUCTS (Public)
# ============================================================
echo -e "${GREEN}[5] Testing: Get Products (Public)${NC}"
echo "Endpoint: GET $API_BASE/products"
echo ""

curl -X GET "$API_BASE/products" \
  -H "Content-Type: application/json" \
  -w "\nHTTP Status: %{http_code}\n" \
  -v

echo -e "\n${YELLOW}Expected Response (200 OK):${NC}"
echo '{
  "success": true,
  "data": {
    "products": [
      {
        "_id": "product_id",
        "name": "Paracetamol 500mg",
        "brand": "Generic",
        "price": 25,
        "mrp": 30,
        "stock": 100,
        "description": "Pain reliever",
        "images": ["https://..."],
        "category": "OTC Medicines"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 20,
      "pages": 2
    }
  }
}'

echo ""

# ============================================================
# 6. GET USER ORDERS (Protected)
# ============================================================
echo -e "${GREEN}[6] Testing: Get User Orders (Protected Route)${NC}"
echo "Endpoint: GET $API_BASE/orders"
echo ""

curl -X GET "$API_BASE/orders" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -w "\nHTTP Status: %{http_code}\n" \
  -v

echo -e "\n${YELLOW}Expected Response (200 OK):${NC}"
echo '{
  "success": true,
  "data": {
    "orders": [
      {
        "_id": "order_id",
        "user": "user_id",
        "items": [
          {
            "productId": "product_id",
            "qty": 2,
            "price": 25
          }
        ],
        "total": 50,
        "status": "pending",
        "createdAt": "2024-01-15T10:00:00.000Z"
      }
    ]
  }
}'

echo ""

# ============================================================
# 7. LOGOUT
# ============================================================
echo -e "${GREEN}[7] Testing: Logout${NC}"
echo "Endpoint: POST $API_BASE/auth/logout"
echo ""

curl -X POST "$API_BASE/auth/logout" \
  -H "Content-Type: application/json" \
  -w "\nHTTP Status: %{http_code}\n" \
  -v

echo -e "\n${YELLOW}Expected Response (200 OK):${NC}"
echo '{
  "success": true,
  "message": "Logged out successfully"
}'

echo ""

# ============================================================
# SUMMARY
# ============================================================
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Test Summary${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo "Status Codes:"
echo "  200 OK - Success"
echo "  400 Bad Request - Validation error"
echo "  401 Unauthorized - Missing/invalid token"
echo "  403 Forbidden - Insufficient permissions"
echo "  404 Not Found - Resource not found"
echo "  410 Gone - Resource expired"
echo "  429 Too Many Requests - Rate limit exceeded"
echo "  500 Internal Server Error - Server error"
echo ""


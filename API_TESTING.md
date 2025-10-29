# API Testing Guide

This guide provides cURL commands and examples for testing the Medical Shop API.

## Quick Start

### Option 1: Using the Test Script

```bash
# Set API base URL
export VITE_API_BASE_URL=http://localhost:4000/api

# Run the comprehensive test script
bash scripts/test-requests.sh

# Or run the quick version
bash scripts/test-requests-quick.sh
```

### Option 2: Manual cURL Commands

Set your API base URL:
```bash
API_BASE=http://localhost:4000/api
PHONE=9876543210  # Your test phone number
```

---

## API Endpoints

### 1. Send OTP

**Endpoint:** `POST /auth/send-otp`  
**Status:** Public  
**Rate Limit:** 5 requests/minute per IP, 3 OTPs/hour per phone

```bash
curl -X POST $API_BASE/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210"}'
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "data": {
    "resendCooldown": "2024-01-15T10:30:00.000Z",
    "otp": "123456"
  }
}
```

**Error Responses:**
- **400 Bad Request:** Invalid phone number
- **429 Too Many Requests:** Rate limit exceeded

---

### 2. Verify OTP

**Endpoint:** `POST /auth/verify-otp`  
**Status:** Public

```bash
curl -X POST $API_BASE/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","otp":"123456"}'
```

**Success Response (200 OK):**
```json
{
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
}
```

**Error Responses:**
- **400 Bad Request:** Invalid OTP
- **410 Gone:** OTP expired
- **403 Forbidden:** Too many failed attempts

---

### 3. Get Current User

**Endpoint:** `GET /auth/me`  
**Status:** Protected (requires access token)

```bash
# Replace <ACCESS_TOKEN> with actual token from verify-otp response
curl -X GET $API_BASE/auth/me \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json"
```

**Success Response (200 OK):**
```json
{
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
}
```

**Error Responses:**
- **401 Unauthorized:** Missing or invalid token

---

### 4. Refresh Access Token

**Endpoint:** `POST /auth/refresh`  
**Status:** Public

```bash
curl -X POST $API_BASE/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"<REFRESH_TOKEN>"}'
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 5. Logout

**Endpoint:** `POST /auth/logout`  
**Status:** Public

```bash
curl -X POST $API_BASE/auth/logout \
  -H "Content-Type: application/json"
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 6. Get Products (Public)

**Endpoint:** `GET /products`  
**Status:** Public

```bash
# Get all products
curl -X GET $API_BASE/products

# With pagination
curl -X GET "$API_BASE/products?page=1&limit=10"

# With search
curl -X GET "$API_BASE/products?search=paracetamol"

# With category filter
curl -X GET "$API_BASE/products?category=OTC%20Medicines"
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "_id": "product_id",
        "name": "Paracetamol 500mg",
        "brand": "Generic",
        "sku": "PAR-500-TAB-10",
        "price": 25,
        "mrp": 30,
        "stock": 100,
        "description": "Effective pain reliever",
        "images": ["https://..."],
        "category": "OTC Medicines",
        "requiresPrescription": false
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "pages": 5
    }
  }
}
```

---

### 7. Get User Orders

**Endpoint:** `GET /orders`  
**Status:** Protected

```bash
curl -X GET $API_BASE/orders \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json"
```

---

## Complete Test Flow Example

```bash
# 1. Send OTP
curl -X POST http://localhost:4000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210"}'

# Response contains OTP in development mode
# Copy the OTP from response

# 2. Verify OTP (replace 123456 with actual OTP)
curl -X POST http://localhost:4000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","otp":"123456"}'

# Response contains accessToken and refreshToken
# Copy the accessToken

# 3. Use access token to access protected routes
export ACCESS_TOKEN="<your-access-token>"

curl -X GET http://localhost:4000/api/auth/me \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

---

## Using Postman

### Import Collection

1. Open Postman
2. Click "Import"
3. Import the following JSON structure:

```json
{
  "info": {
    "name": "Medical Shop API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Send OTP",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"phone\": \"9876543210\"\n}"
        },
        "url": {
          "raw": "{{baseUrl}}/auth/send-otp",
          "host": ["{{baseUrl}}"],
          "path": ["auth", "send-otp"]
        }
      }
    },
    {
      "name": "Verify OTP",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"phone\": \"9876543210\",\n  \"otp\": \"123456\"\n}"
        },
        "url": {
          "raw": "{{baseUrl}}/auth/verify-otp",
          "host": ["{{baseUrl}}"],
          "path": ["auth", "verify-otp"]
        }
      }
    },
    {
      "name": "Get Current User",
      "request": {
        "auth": {
          "type": "bearer",
          "bearer": [
            {
              "key": "token",
              "value": "{{accessToken}}",
              "type": "string"
            }
          ]
        },
        "method": "GET",
        "url": {
          "raw": "{{baseUrl}}/auth/me",
          "host": ["{{baseUrl}}"],
          "path": ["auth", "me"]
        }
      }
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:4000/api"
    },
    {
      "key": "accessToken",
      "value": ""
    }
  ]
}
```

---

## Common HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Success |
| 201 | Created | Resource created |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 410 | Gone | Resource expired |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |

---

## Tips

1. **Save tokens:** After verifying OTP, save the `accessToken` for subsequent requests
2. **Token expiration:** Access tokens expire in 15 minutes, use refresh token to get new one
3. **Rate limiting:** Don't exceed 5 requests/minute to avoid 429 errors
4. **Phone format:** Use 10-digit phone numbers without country code or +91 prefix
5. **Development mode:** OTPs are returned in API response in development
6. **Production:** OTPs are NEVER returned in production - sent only via SMS

---

## Troubleshooting

**Connection refused:**
- Check if backend is running: `curl http://localhost:4000/api/health`
- Verify backend is on correct port

**401 Unauthorized:**
- Check token is valid and not expired
- Verify Authorization header format: `Bearer <token>`

**429 Too Many Requests:**
- Wait 1 minute (IP rate limit)
- Or wait 1 hour (phone rate limit)

**CORS errors:**
- Check frontend URL is in allowed origins
- Verify CORS headers in response







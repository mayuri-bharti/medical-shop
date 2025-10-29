# Environment Variables Setup Guide

This guide explains how to set up environment variables for the Medical Shop application.

## Backend Environment Variables

Create `backend/.env` from `backend/env.example`:

```bash
cd backend
cp env.example .env
```

### Required Variables

```bash
# MongoDB Database
MONGO_URL=mongodb://mongo:27017/medshop

# Redis Cache
REDIS_URL=redis://redis:6379

# JWT Secrets
JWT_SECRET=super_secret_jwt_key
JWT_REFRESH_SECRET=another_secret

# OTP Provider (twilio | msg91 | mock)
OTP_PROVIDER=mock

# Twilio Configuration
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM=+12345

# MSG91 Configuration
MSG91_API_KEY=
MSG91_SENDER=MEDSHOP

# Frontend URL
FRONTEND_BASE=http://localhost:5173

# Server Port
PORT=4000

# Environment
NODE_ENV=development
```

### Backend Variable Descriptions

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URL` | MongoDB connection string | `mongodb://localhost:27017/medshop` |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `JWT_SECRET` | Secret for signing JWT tokens | `your-secret-key-here` |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens | `your-refresh-secret` |
| `OTP_PROVIDER` | SMS provider: mock/twilio/msg91 | `mock` |
| `TWILIO_ACCOUNT_SID` | Twilio account SID | `ACxxxxxxxxxxxxx` |
| `TWILIO_AUTH_TOKEN` | Twilio auth token | `your-auth-token` |
| `TWILIO_FROM` | Twilio phone number | `+1234567890` |
| `MSG91_API_KEY` | MSG91 API key | `your-api-key` |
| `MSG91_SENDER` | MSG91 sender ID | `MEDSHOP` |
| `FRONTEND_BASE` | Frontend application URL | `http://localhost:5173` |
| `PORT` | Backend server port | `4000` |
| `NODE_ENV` | Environment mode | `development` or `production` |

---

## Frontend Environment Variables

Create `frontend/.env` from `frontend/env.example`:

```bash
cd frontend
cp env.example .env
```

### Required Variables

```bash
VITE_API_BASE_URL=http://localhost:4000/api
```

### Frontend Variable Descriptions

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:4000/api` |

---

## Environment-Specific Configurations

### Development

**Backend (.env):**
```bash
MONGO_URL=mongodb://localhost:27017/medshop
REDIS_URL=redis://localhost:6379
PORT=4000
NODE_ENV=development
OTP_PROVIDER=mock
```

**Frontend (.env):**
```bash
VITE_API_BASE_URL=http://localhost:4000/api
```

### Production

**Backend (.env):**
```bash
MONGO_URL=mongodb+srv://user:pass@cluster.mongodb.net/medshop
REDIS_URL=redis://redis-server:6379
PORT=4000
NODE_ENV=production
OTP_PROVIDER=twilio
JWT_SECRET=<strong-random-secret-32-chars>
```

**Frontend (.env):**
```bash
VITE_API_BASE_URL=https://api.medishop.com/api
```

### Docker Compose

**Backend (.env):**
```bash
MONGO_URL=mongodb://mongo:27017/medshop
REDIS_URL=redis://redis:6379
# ... other variables
```

Note: Service names match Docker Compose service names.

---

## Quick Setup

### 1. Backend Setup

```bash
cd backend
cp env.example .env
# Edit .env with your values
```

### 2. Frontend Setup

```bash
cd frontend
cp env.example .env
# Edit .env with your values
```

### 3. Docker Setup

Environment variables are automatically loaded from:
- `backend/env.example` → `backend/.env`
- `frontend/env.example` → `frontend/.env`

Or override in `infra/docker-compose.yml`:

```yaml
services:
  backend:
    environment:
      - MONGO_URL=${MONGO_URL}
      - JWT_SECRET=${JWT_SECRET}
```

---

## Security Notes

1. **Never commit .env files** - They're in `.gitignore`
2. **Use strong secrets** - JWT_SECRET should be at least 32 characters
3. **Rotate secrets regularly** - Especially in production
4. **Use environment-specific values** - Different secrets for dev/staging/prod
5. **Use secret managers in production** - AWS Secrets Manager, HashiCorp Vault, etc.

---

## Generating Secrets

### Generate JWT Secret

**Linux/Mac:**
```bash
openssl rand -hex 32
```

**Node.js:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Online:**
```bash
# Visit https://randomkeygen.com/
```

### Generate Database Password

```bash
# Strong random password
openssl rand -base64 24
```

---

## Troubleshooting

### Backend won't connect to MongoDB

**Issue:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
```bash
# Check MongoDB is running
docker-compose ps mongo

# Verify connection string
echo $MONGO_URL

# Test connection
mongosh $MONGO_URL
```

### Frontend can't reach backend

**Issue:** `CORS error` or `Connection refused`

**Solution:**
1. Check backend is running on correct port
2. Verify `VITE_API_BASE_URL` matches backend URL
3. Check CORS configuration in backend
4. Verify network connectivity

### OTP not sending

**Issue:** OTP generation fails

**Solution:**
1. Check `OTP_PROVIDER` is set correctly
2. For Twilio: Verify credentials
3. For MSG91: Verify API key
4. For Mock: Check console logs
5. Verify rate limits not exceeded

---

## Environment Files Structure

```
medical-shop/
├── backend/
│   ├── env.example       # Template (committed)
│   └── .env             # Actual values (gitignored)
├── frontend/
│   ├── env.example       # Template (committed)
│   └── .env             # Actual values (gitignored)
└── infra/
    └── .env             # Docker Compose overrides (optional)
```

---

## Additional Resources

- [Backend Documentation](./BACKEND_STRUCTURE.md)
- [Docker Setup](./DOCKER.md)
- [Security Guide](./SECURITY.md)
- [Deployment Guide](./PRODUCTION_DEPLOYMENT.md)


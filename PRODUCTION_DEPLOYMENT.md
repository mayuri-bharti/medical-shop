# Production Deployment Guide

This guide covers deploying the Medical Shop application to production environments.

## 🚀 Deployment Options

### 1. Frontend - Vercel (Recommended)

Vercel is the recommended platform for deploying the React frontend with automatic deployments and global CDN.

#### Prerequisites
- GitHub account
- Vercel account
- Frontend code in a Git repository

#### Steps

1. **Push code to GitHub**
   ```bash
   cd frontend
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Choose the frontend directory as root

3. **Configure environment variables**
   ```
   VITE_API_BASE_URL=https://your-backend-api.com/api
   ```

4. **Build settings**
   - **Framework Preset:** Vite
   - **Root Directory:** frontend
   - **Build Command:** `npm run build`
   - **Output Directory:** dist

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Access your deployed app via the provided URL

#### Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

#### Environment Variables for Production
```bash
# Required
VITE_API_BASE_URL=https://api.medishop.com/api

# Optional
VITE_APP_NAME=MediShop
VITE_APP_VERSION=1.0.0
```

---

### 2. Backend - Render

Render provides a simple way to deploy Node.js backends with automatic SSL and managed infrastructure.

#### Prerequisites
- Render account (free tier available)
- GitHub repository
- MongoDB Atlas account (for managed MongoDB)

#### Steps

1. **Create MongoDB Atlas Database** (Recommended)
   - Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create a new cluster (free tier M0)
   - Create a database user
   - Whitelist IP: `0.0.0.0/0` (or Render's IP ranges)
   - Copy connection string

2. **Set up Backend on Render**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect GitHub repository
   - Select the backend directory

3. **Configure service**
   - **Name:** medishop-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free (or paid for better performance)

4. **Environment Variables**
   ```bash
   NODE_ENV=production
   PORT=10000
   
   # Database
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/medical-shop?retryWrites=true&w=majority
   
   # JWT
   JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long
   
   # CORS
   FRONTEND_BASE_URL=https://your-frontend.vercel.app
   ALLOWED_ORIGINS=https://your-frontend.vercel.app
   
   # OTP Provider
   OTP_PROVIDER=twilio  # or msg91
   TWILIO_ACCOUNT_SID=your-account-sid
   TWILIO_AUTH_TOKEN=your-auth-token
   TWILIO_FROM=+1234567890
   
   # Redis (Optional)
   REDIS_URL=redis://default:password@redis-server:6379
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note the service URL (e.g., `https://medishop-backend.onrender.com`)

6. **Update Frontend Environment Variable**
   - Go to Vercel project settings
   - Update `VITE_API_BASE_URL` to your Render backend URL

#### Auto-Deploy
- Render automatically deploys on every push to the main branch
- Health checks ensure service availability

---

### 3. Backend - Heroku

Alternative to Render, Heroku provides easy Node.js deployment with add-ons.

#### Prerequisites
- Heroku CLI installed
- Heroku account
- Git configured

#### Steps

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows
   Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku app**
   ```bash
   cd backend
   heroku create medishop-backend
   ```

4. **Add MongoDB Atlas**
   ```bash
   # Option 1: Use MongoDB Atlas (Recommended)
   # Get connection string from atlas.mongodb.com
   
   # Option 2: Use Heroku add-on (Paid)
   heroku addons:create mongolab:sandbox
   ```

5. **Configure environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-super-secret-jwt-key
   heroku config:set MONGO_URL="mongodb+srv://..."
   heroku config:set FRONTEND_BASE_URL="https://your-frontend.vercel.app"
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

7. **Check logs**
   ```bash
   heroku logs --tail
   ```

---

## 🔧 Post-Deployment Configuration

### 1. CORS Configuration

Update backend `ALLOWED_ORIGINS` to include your production frontend URL:
```bash
ALLOWED_ORIGINS=https://your-app.vercel.app,https://www.yourdomain.com
```

### 2. SSL/HTTPS

- **Vercel:** Automatic SSL certificates
- **Render:** Automatic SSL certificates
- **Heroku:** Automatic SSL certificates

### 3. Environment Variables Review

Ensure all sensitive variables are set in production:
```bash
# Security
JWT_SECRET=strong-random-secret
MONGO_PASSWORD=strong-password

# OTP Provider
TWILIO_AUTH_TOKEN=secret-token

# API Keys
MSG91_API_KEY=secret-key
```

### 4. Database Backups

#### MongoDB Atlas
- Automated daily backups (included)
- Restore from any point in time
- Configuration: Cluster → Backup → Configure Backup

#### Self-Hosted MongoDB
```bash
# Create backup
mongodump --uri="mongodb://..." --out=/backup/$(date +%Y%m%d)

# Schedule daily backups (cron)
0 2 * * * mongodump --uri="..." --out=/backup/$(date +\%Y\%m\%d)
```

### 5. Monitoring

#### Application Monitoring
- **Vercel Analytics:** Built-in performance monitoring
- **Render Metrics:** CPU, memory, response times
- **Heroku Metrics:** Dyno metrics dashboard

#### Logging
```bash
# Render
# Access logs from dashboard or via API

# Heroku
heroku logs --tail

# Vercel
# Access from deployment logs
```

---

## 🔒 Security Checklist

- [ ] Strong JWT_SECRET (32+ characters)
- [ ] MongoDB connection with authentication
- [ ] CORS configured for production domains only
- [ ] Environment variables secured (not in code)
- [ ] HTTPS enforced (automatic on Vercel/Render/Heroku)
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] Error handling without sensitive data exposure
- [ ] Regular dependency updates
- [ ] Database backups configured

---

## 📊 Performance Optimization

### Frontend
1. **Vite Build Optimization**
   - Automatic code splitting
   - Tree shaking
   - Minification

2. **CDN**
   - Vercel global CDN
   - Static asset caching

3. **Lazy Loading**
   - Route-based code splitting
   - Component lazy loading

### Backend
1. **Caching**
   - Redis for OTP rate limiting
   - Response caching for static data

2. **Database**
   - Indexed queries
   - Connection pooling

3. **Compression**
   - Gzip compression enabled
   - JSON compression

---

## 🐛 Troubleshooting

### Backend Issues

**Connection refused:**
```bash
# Check environment variables
heroku config  # or render dashboard

# Check logs
heroku logs --tail
```

**MongoDB connection errors:**
- Verify connection string
- Check IP whitelist
- Verify credentials

**JWT errors:**
- Ensure JWT_SECRET is set
- Check token expiration
- Verify token format

### Frontend Issues

**API calls failing:**
- Check CORS configuration
- Verify VITE_API_BASE_URL
- Check network tab for errors

**Build failures:**
- Check Node version
- Verify environment variables
- Check build logs

---

## 📈 Scaling

### Horizontal Scaling

**Backend:**
```bash
# Render
Upgrade to Standard plan for better performance

# Heroku
heroku ps:scale web=2
```

**Frontend:**
- Vercel automatically scales with traffic
- CDN handles distributed load

### Vertical Scaling

**Database:**
- Upgrade MongoDB Atlas tier
- Optimize queries with indexes
- Implement pagination

---

## 🔄 CI/CD Integration

### GitHub Actions

Already configured in `.github/workflows/ci.yml`:
- Runs tests on push/PR
- Checks code quality
- Validates builds

### Automatic Deployments

- **Vercel:** Deploys on push to main branch
- **Render:** Deploys on push to main branch
- **Heroku:** Deploys on push to heroku remote

---

## 📞 Support

For deployment issues:
1. Check logs in your hosting platform
2. Review environment variables
3. Verify database connections
4. Test locally first
5. Review error messages in browser console

---

## 🎯 Next Steps

1. Set up monitoring (Sentry, LogRocket)
2. Configure analytics (Google Analytics, Mixpanel)
3. Set up error tracking
4. Configure backup strategies
5. Plan for scaling
6. Review security policies
7. Set up staging environment







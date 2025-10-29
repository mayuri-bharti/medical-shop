# Security Checklist & Best Practices

This document outlines security measures for the Medical Shop application and serves as a checklist for secure deployment.

## 🔒 Security Checklist

### 1. ✅ HTTPS/TLS Enforcement

**Status:** Configured via hosting platform (Vercel/Render/Heroku)

**Implementation:**
- Production hosts enforce HTTPS automatically
- Redirect HTTP → HTTPS configured
- TLS 1.2+ enforced
- HSTS headers recommended

**Verification:**
```bash
# Check HTTPS is enforced
curl -I https://your-domain.com

# Verify TLS version
openssl s_client -connect your-domain.com:443 -tls1_2
```

**Current Implementation:**
- Vercel/Render/Heroku provide automatic SSL certificates
- Helmet.js includes HTTPS enforcement in production mode

---

### 2. ✅ Secure Cookie Configuration

**Status:** Needs implementation for refresh tokens

**Implementation:**
```javascript
// backend/src/routes/auth.js
router.post('/verify-otp', async (req, res) => {
  // ... OTP verification logic ...
  
  const { refreshToken } = tokens
  
  // Set secure cookie for refresh token
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,        // Prevents JavaScript access
    secure: true,          // Only sent over HTTPS
    sameSite: 'strict',    // CSRF protection
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/api/auth'      // Restrict to auth endpoints
  })
  
  res.json({
    success: true,
    data: {
      accessToken,
      user,
      // Don't send refreshToken in response body
    }
  })
})
```

**Checklist:**
- [x] `httpOnly: true` - Prevents XSS attacks
- [x] `secure: true` - HTTPS only
- [ ] `sameSite: 'strict'` or `'lax'` - CSRF protection
- [x] Max age set (7 days for refresh token)
- [x] Path restricted to auth endpoints only

**Production Settings:**
```javascript
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production', // HTTPS in production
  sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  path: '/api/auth',
  domain: process.env.COOKIE_DOMAIN || undefined
}
```

---

### 3. ✅ OTP Hashing with bcrypt

**Status:** Implemented ✓

**Implementation:**
```javascript
// backend/src/services/otpService.js
const bcrypt = require('bcryptjs')

const generateOtp = async (phone, purpose) => {
  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  
  // Hash OTP with bcrypt (NEVER store plaintext)
  const saltRounds = 10
  const otpHash = await bcrypt.hash(otp, saltRounds)
  
  // Store ONLY the hash
  await Otp.create({
    phone,
    otpHash,  // Only hash is stored
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    attempts: 0
  })
  
  // Return plain OTP for sending (NOT stored in DB)
  return { success: true, otp }
}

const verifyOtp = async (phone, otp, purpose) => {
  const otpDoc = await Otp.findOne({ phone, purpose, isUsed: false })
  
  // Verify using bcrypt.compare (never decrypt)
  const isValid = await bcrypt.compare(otp, otpDoc.otpHash)
  
  if (!isValid) {
    // Increment attempts
    otpDoc.attempts += 1
    await otpDoc.save()
    throw new Error('Invalid OTP')
  }
  
  // Mark as used
  otpDoc.isUsed = true
  await otpDoc.save()
  
  return { success: true }
}
```

**Security Notes:**
- ✅ OTPs are hashed with bcrypt (10 rounds)
- ✅ Plain text OTPs are NEVER stored in database
- ✅ Only hashed OTPs are compared during verification
- ✅ Expired OTPs are automatically deleted via TTL index
- ✅ OTPs are marked as used after successful verification
- ⚠️ In development, OTPs may be returned in API response (DO NOT do this in production)

**Production Checklist:**
- [x] OTPs hashed with bcrypt
- [x] Plain text never stored
- [x] TTL index for automatic cleanup
- [ ] Remove OTP from API responses in production
- [ ] Log OTP generation but not the actual value

---

### 4. ✅ Rate Limiting

**Status:** Implemented ✓

**Implementation:**

**IP-based Rate Limiting:**
```javascript
// backend/src/routes/auth.js
const rateLimit = require('express-rate-limit')

// General rate limit (5 requests per minute per IP)
const authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  message: 'Too many requests from this IP, please try again later'
})

router.post('/send-otp', authLimiter, async (req, res) => {
  // ...
})
```

**Phone-based Rate Limiting:**
```javascript
// backend/src/services/otpService.js
const checkRateLimit = async (phone) => {
  const ONE_HOUR = 60 * 60 * 1000
  const MAX_SENDS = 3
  
  const recentOtp = await Otp.findOne({
    phone,
    createdAt: { $gte: new Date(Date.now() - ONE_HOUR) }
  })
  
  const sendCount = recentOtp?.sendCount || 0
  
  if (sendCount >= MAX_SENDS) {
    return {
      allowed: false,
      message: 'Too many OTP requests. Please try again in an hour.'
    }
  }
  
  return { allowed: true }
}
```

**Redis Rate Limiting (Optional):**
```javascript
const redis = require('redis')
const client = redis.createClient(process.env.REDIS_URL)

const redisRateLimit = async (key, windowMs, maxRequests) => {
  const current = await client.incr(key)
  
  if (current === 1) {
    await client.expire(key, windowMs / 1000)
  }
  
  if (current > maxRequests) {
    return { allowed: false }
  }
  
  return { allowed: true }
}
```

**Rate Limiting Checklist:**
- [x] IP-based rate limiting (5 req/min)
- [x] Phone-based rate limiting (3 OTPs/hour)
- [x] Account lockout after 5 failed attempts (15 min)
- [ ] Redis rate limiting for distributed systems
- [ ] Progressive rate limiting (increase delays)

---

### 5. ✅ Input Validation & Sanitization

**Status:** Implemented ✓

**Implementation:**

**Express Validator:**
```javascript
// backend/src/routes/auth.js
const { body, validationResult } = require('express-validator')

router.post('/send-otp', [
  body('phone')
    .isMobilePhone('en-IN', { strictMode: false })
    .withMessage('Please provide a valid Indian phone number')
    .trim()
    .escape(), // Sanitize input
  
  body('otp')
    .isLength({ min: 6, max: 6 })
    .isNumeric()
    .withMessage('OTP must be 6 digits')
    .escape()
], async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    })
  }
  
  // Process validated input
  const { phone } = req.body // Sanitized and validated
})
```

**Helmet.js for Security Headers:**
```javascript
// backend/src/index.js
const helmet = require('helmet')

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", process.env.FRONTEND_BASE_URL]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  xssFilter: true,
  noSniff: true,
  frameguard: { action: 'deny' }
}))
```

**SQL/NoSQL Injection Prevention:**
```javascript
// ✅ Safe - Parameterized queries
const user = await User.findOne({ phone: req.body.phone })

// ❌ Unsafe - Never use
// const user = await User.findOne({ phone: { $gt: "" } })
```

**Validation Checklist:**
- [x] Express Validator for all inputs
- [x] XSS protection (helmet, input escaping)
- [x] SQL/NoSQL injection prevention
- [x] Content Security Policy headers
- [x] HSTS headers
- [x] Input validation and sanitization
- [ ] Regular expression DoS prevention
- [ ] File upload validation (type, size)

---

### 6. ✅ JWT Security

**Status:** Implemented ✓

**Implementation:**

**Strong JWT Secret:**
```javascript
// backend/src/services/otpService.js
const jwt = require('jsonwebtoken')

const createTokens = (user) => {
  const secret = process.env.JWT_SECRET
  
  // Secret should be at least 32 characters
  if (secret && secret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters')
  }
  
  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    secret,
    { expiresIn: '15m' } // Short expiration
  )
  
  const refreshToken = jwt.sign(
    { userId: user._id, type: 'refresh' },
    secret,
    { expiresIn: '7d' } // Longer expiration
  )
  
  return { accessToken, refreshToken }
}
```

**JWT Verification:**
```javascript
// backend/src/middleware/auth.js
const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET)
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token expired')
    }
    throw new Error('Invalid token')
  }
}
```

**JWT Checklist:**
- [x] Strong secret (min 32 characters)
- [x] Short access token expiration (15 min)
- [x] Longer refresh token expiration (7 days)
- [x] Store secret in environment variables
- [ ] Token rotation implementation
- [ ] Blacklist invalidated tokens
- [ ] Use RS256 for asymmetric signing (optional)
- [ ] Implement refresh token rotation

**Secret Management:**
```bash
# Use environment variables
export JWT_SECRET=$(openssl rand -hex 32)

# Or use secret manager (AWS Secrets Manager, HashiCorp Vault)
# For production: Use platform secret managers
```

---

### 7. ✅ Secure Logging & Audit Trail

**Status:** Needs production configuration

**Implementation:**

**Auth Event Logging:**
```javascript
// backend/src/routes/auth.js
const logger = require('../utils/logger')

router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp } = req.body
    
    // Log auth attempt (DO NOT log OTP)
    logger.info('OTP verification attempt', {
      phone,
      timestamp: new Date(),
      ip: req.ip,
      userAgent: req.get('user-agent')
    })
    
    const result = await verifyOtp(phone, otp)
    
    // Log success
    logger.info('OTP verified successfully', {
      phone,
      timestamp: new Date()
      // Don't log tokens
    })
    
    res.json({ success: true, data: tokens })
  } catch (error) {
    // Log failure
    logger.warn('OTP verification failed', {
      phone,
      error: error.message,
      timestamp: new Date(),
      ip: req.ip
    })
    
    res.status(400).json({ success: false, message: error.message })
  }
})
```

**Suspicious Activity Detection:**
```javascript
const detectSuspiciousActivity = async (req) => {
  const { phone, ip } = req
  
  // Check for multiple failed attempts
  const failedAttempts = await Otp.countDocuments({
    phone,
    attempts: { $gte: 3 },
    updatedAt: { $gte: new Date(Date.now() - 15 * 60 * 1000) }
  })
  
  if (failedAttempts > 0) {
    logger.warn('Suspicious activity detected', {
      phone,
      ip,
      event: 'multiple_failed_attempts',
      timestamp: new Date()
    })
    
    // Alert security team
    // Implement additional security measures
  }
  
  // Check for unusual IP patterns
  const ipsForPhone = await Otp.distinct('createdByIp', { phone })
  if (ipsForPhone.length > 3) {
    logger.warn('Multiple IPs for phone', {
      phone,
      ips: ipsForPhone
    })
  }
}
```

**Logging Checklist:**
- [x] Log auth attempts (success/failure)
- [x] Log suspicious activity
- [ ] DO NOT log OTPs in production
- [ ] DO NOT log passwords or tokens
- [ ] Implement log rotation
- [ ] Centralized logging (ELK, CloudWatch)
- [ ] Alert on security events
- [ ] GDPR compliance for logs

**Production Logging:**
```javascript
// Use structured logging
const winston = require('winston')

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})

// In production, use centralized logging
if (process.env.NODE_ENV === 'production') {
  logger.add(new winston.transports.Http({
    host: 'log-server',
    port: 5000,
    path: '/logs'
  }))
}
```

---

### 8. ✅ CORS Configuration

**Status:** Implemented ✓

**Implementation:**

**Production CORS:**
```javascript
// backend/src/index.js
const cors = require('cors')

const allowedOrigins = [
  process.env.FRONTEND_BASE_URL,
  'https://yourdomain.com',
  'https://www.yourdomain.com'
].filter(Boolean)

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true)
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true, // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['X-Total-Count']
}))
```

**Environment-based CORS:**
```javascript
const corsOptions = {
  origin: process.env.NODE_ENV === 'production'
    ? allowedOrigins // Strict in production
    : 'http://localhost:5173', // Relaxed in development
  credentials: true
}

app.use(cors(corsOptions))
```

**CORS Checklist:**
- [x] Allowlist specific frontend domains
- [x] Support credentials (cookies)
- [x] Restrict HTTP methods
- [x] Restrict headers
- [x] Environment-specific configuration
- [ ] Preflight request handling
- [ ] Rate limit by origin

---

## 🛡️ Additional Security Measures

### Database Security

- [x] MongoDB authentication enabled
- [x] Strong database passwords
- [x] IP whitelist for database access
- [ ] Database encryption at rest
- [ ] Regular backups
- [ ] Database access logging

### API Security

- [x] API versioning (`/api/v1/...`)
- [x] Rate limiting per endpoint
- [x] Request timeout configuration
- [x] Payload size limits
- [ ] API key authentication (for third-party)
- [ ] Webhook signature verification

### Dependencies

- [x] Regular dependency updates
- [x] npm audit for vulnerabilities
- [ ] Automated security scanning
- [ ] Snyk or similar integration
- [ ] Keep security patches updated

### Infrastructure

- [x] Non-root containers
- [x] Minimal base images (Alpine)
- [x] Secrets in environment variables
- [x] Network isolation
- [ ] Regular security scans
- [ ] Firewall configuration
- [ ] DDoS protection

---

## 📋 Security Audit Checklist

Before production deployment:

### Code Security
- [ ] All OTPs hashed with bcrypt
- [ ] No sensitive data in code
- [ ] Input validation on all endpoints
- [ ] SQL/NoSQL injection prevented
- [ ] XSS protection enabled
- [ ] CSRF protection configured

### Authentication
- [ ] Strong JWT secrets (32+ chars)
- [ ] Token expiration configured
- [ ] Refresh token in HttpOnly cookie
- [ ] Password reset implemented securely
- [ ] Account lockout after failed attempts

### Network Security
- [ ] HTTPS enforced
- [ ] TLS 1.2+ configured
- [ ] CORS allowlist configured
- [ ] Rate limiting active
- [ ] Firewall rules configured

### Data Protection
- [ ] Database encryption
- [ ] Regular backups
- [ ] PII handling compliant
- [ ] Logs don't contain sensitive data
- [ ] Secure file uploads

### Monitoring
- [ ] Security event logging
- [ ] Audit trail configured
- [ ] Alert system for suspicious activity
- [ ] Log retention policy
- [ ] Error tracking (Sentry)

---

## 🔄 Security Maintenance

### Regular Tasks

1. **Weekly:**
   - Review security logs
   - Check for suspicious activity
   - Update dependencies

2. **Monthly:**
   - Security audit
   - Review access logs
   - Update secrets

3. **Quarterly:**
   - Penetration testing
   - Security training
   - Review incident response plan

### Incident Response

1. **Detection:** Monitor logs and alerts
2. **Assessment:** Determine severity
3. **Containment:** Isolate affected systems
4. **Recovery:** Restore from backups
5. **Review:** Post-incident analysis

---

## 📚 Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [MongoDB Security Checklist](https://docs.mongodb.com/manual/administration/security-checklist/)
- [JWT Best Practices](https://datatracker.ietf.org/doc/html/rfc8725)
- [CORS Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## 📧 Security Reporting

To report a security vulnerability, please email: security@medishop.com

Do NOT create a public GitHub issue for security vulnerabilities.


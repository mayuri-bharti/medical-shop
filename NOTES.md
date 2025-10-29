# Implementation Notes & Best Practices

This document contains implementation tips, best practices, and important notes for the Medical Shop application.

## 🔐 Authentication & OTP

### OTP Hashing with bcrypt

**Always hash OTPs before storing in database:**

```javascript
// backend/src/services/otpService.js
const bcrypt = require('bcryptjs')

// Generate and hash OTP
const generateOtp = async (phone, purpose) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  
  // Hash OTP with bcrypt (10 rounds recommended)
  const saltRounds = 10
  const otpHash = await bcrypt.hash(otp, saltRounds)
  
  // Store ONLY the hash in database
  await Otp.create({
    phone,
    otpHash,  // Never store plain OTP
    expiresAt: new Date(Date.now() + 5 * 60 * 1000)
  })
  
  // Return plain OTP for sending (NOT stored)
  return { success: true, otp }
}

// Verify OTP using bcrypt.compare
const verifyOtp = async (phone, otp, purpose) => {
  const otpDoc = await Otp.findOne({ phone, purpose, isUsed: false })
  
  if (!otpDoc) {
    throw new Error('OTP not found')
  }
  
  // Use bcrypt.compare (NEVER try to decrypt)
  const isValid = await bcrypt.compare(otp, otpDoc.otpHash)
  
  if (!isValid) {
    otpDoc.attempts += 1
    await otpDoc.save()
    throw new Error('Invalid OTP')
  }
  
  return { success: true }
}
```

**Important Points:**
- ✅ Always use `bcrypt.hash()` to hash OTPs
- ✅ Always use `bcrypt.compare()` for verification (never decrypt)
- ✅ Use 10+ salt rounds for security
- ✅ Plain text OTPs should NEVER be stored in database
- ✅ Return OTP in response only in development mode
- ⚠️ In production, OTPs should only be sent via SMS/Email

---

## 🚦 Rate Limiting

### Redis for Rate Limiting (Recommended)

**Use Redis for distributed rate limiting:**

```javascript
// backend/src/services/rateLimiter.js
const redis = require('redis')
const client = redis.createClient(process.env.REDIS_URL)

const checkRateLimit = async (key, windowMs, maxRequests) => {
  const current = await client.incr(key)
  
  if (current === 1) {
    // Set expiration on first request
    await client.expire(key, windowMs / 1000)
  }
  
  if (current > maxRequests) {
    return {
      allowed: false,
      message: 'Rate limit exceeded'
    }
  }
  
  return { allowed: true }
}

// OTP send limit: 3 per hour
const checkOtpSendLimit = async (phone) => {
  const key = `otp:send:${phone}`
  return checkRateLimit(key, 60 * 60 * 1000, 3) // 1 hour, 3 max
}

// Account lockout: 5 attempts, 15 min lock
const checkAccountLock = async (phone) => {
  const key = `otp:attempts:${phone}`
  const attempts = await client.incr(key)
  
  if (attempts === 1) {
    await client.expire(key, 15 * 60) // 15 minutes
  }
  
  if (attempts > 5) {
    return { locked: true }
  }
  
  return { locked: false, attemptsLeft: 5 - attempts }
}
```

### MongoDB Fallback (No Redis)

**If Redis not available, use MongoDB-based counter:**

```javascript
// backend/src/services/rateLimiter.js (fallback)
const checkRateLimit = async (phone, windowMs, maxRequests) => {
  const startTime = new Date(Date.now() - windowMs)
  
  // Count requests in time window
  const count = await RequestLog.countDocuments({
    phone,
    timestamp: { $gte: startTime }
  })
  
  if (count >= maxRequests) {
    return {
      allowed: false,
      message: 'Rate limit exceeded'
    }
  }
  
  // Log request
  await RequestLog.create({
    phone,
    timestamp: new Date()
  })
  
  return { allowed: true }
}

// Cleanup old logs periodically
const cleanupOldLogs = async () => {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
  await RequestLog.deleteMany({
    timestamp: { $lt: oneHourAgo }
  })
}

// Run cleanup every hour
setInterval(cleanupOldLogs, 60 * 60 * 1000)
```

**When to use which:**
- **Redis:** Production, distributed systems, high traffic
- **MongoDB:** Development, single instance, Redis not available

---

## 🔑 JWT Token Management

### Token Expiration & Storage

```javascript
// backend/src/services/otpService.js
const jwt = require('jsonwebtoken')

const createTokens = (user) => {
  const secret = process.env.JWT_SECRET
  
  // Short-lived access token (15 minutes)
  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    secret,
    { expiresIn: '15m' }
  )
  
  // Long-lived refresh token (7 days)
  const refreshToken = jwt.sign(
    { userId: user._id, type: 'refresh' },
    secret,
    { expiresIn: '7d' }
  )
  
  return { accessToken, refreshToken }
}
```

### Client-Side Storage Strategy

**Frontend implementation:**

```javascript
// frontend/src/lib/api.js

// Store access token in memory (NOT localStorage)
let accessToken = null

export const setAccessToken = (token) => {
  accessToken = token
  // Optional: Keep in sessionStorage for page refresh
  sessionStorage.setItem('accessToken', token)
}

export const getAccessToken = () => {
  // Prefer in-memory, fallback to sessionStorage
  return accessToken || sessionStorage.getItem('accessToken')
}

export const removeAccessToken = () => {
  accessToken = null
  sessionStorage.removeItem('accessToken')
}
```

### Refresh Token as HttpOnly Cookie

**Backend implementation:**

```javascript
// backend/src/routes/auth.js
router.post('/verify-otp', async (req, res) => {
  const { accessToken, refreshToken } = await createTokens(user)
  
  // Set refresh token as HttpOnly cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,      // Prevents JavaScript access (XSS protection)
    secure: process.env.NODE_ENV === 'production', // HTTPS only in production
    sameSite: 'strict',  // CSRF protection
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/api/auth'    // Only sent to auth endpoints
  })
  
  // Return access token in response body (stored in memory)
  res.json({
    success: true,
    data: {
      accessToken,
      user
      // refreshToken not included in response
    }
  })
})
```

**Why this strategy:**
- ✅ Access token: Short-lived, stored in memory (XSS protection)
- ✅ Refresh token: Long-lived, HttpOnly cookie (XSS + CSRF protection)
- ✅ Automatic cleanup when token expires
- ✅ Secure against common attacks

---

## 📁 File Uploads

### Development: Local Storage

**Simple file upload with Multer:**

```javascript
// backend/src/routes/prescriptions.js
const multer = require('multer')
const path = require('path')

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/prescriptions')
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, `prescription-${uniqueSuffix}${path.extname(file.originalname)}`)
  }
})

// File filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Invalid file type. Only PDF, JPG, PNG allowed.'), false)
  }
}

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB max
  },
  fileFilter: fileFilter
})

router.post('/', auth, upload.single('prescription'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }
    
    const prescription = await Prescription.create({
      user: req.userId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
      size: req.file.size,
      mimetype: req.file.mimetype
    })
    
    res.json({
      success: true,
      data: prescription
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})
```

### Production: Cloud Storage (AWS S3/Cloudinary)

**Upload to S3:**

```javascript
// backend/src/services/fileUpload.js
const AWS = require('aws-sdk')
const multer = require('multer')
const multerS3 = require('multer-s3')

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
})

const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.AWS_S3_BUCKET,
    acl: 'private',
    key: (req, file, cb) => {
      const folder = 'prescriptions'
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
      cb(null, `${folder}/${req.userId}/${uniqueSuffix}${path.extname(file.originalname)}`)
    },
    contentType: multerS3.AUTO_CONTENT_TYPE
  }),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Invalid file type'), false)
    }
  }
})

// Generate signed URL for access
const getPrescriptionUrl = async (key) => {
  const params = {
    Bucket: process.env.AWS_S3_BUCKET,
    Key: key,
    Expires: 3600 // 1 hour
  }
  return s3.getSignedUrlPromise('getObject', params)
}
```

**Upload to Cloudinary:**

```javascript
// backend/src/services/fileUpload.js
const cloudinary = require('cloudinary').v2
const multer = require('multer')

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})

const upload = multer({ dest: 'temp/' })

router.post('/', auth, upload.single('prescription'), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'prescriptions',
      resource_type: 'auto'
    })
    
    const prescription = await Prescription.create({
      user: req.userId,
      url: result.secure_url,
      cloudinaryId: result.public_id,
      format: result.format,
      size: result.bytes
    })
    
    // Delete temp file
    fs.unlinkSync(req.file.path)
    
    res.json({
      success: true,
      data: prescription
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})
```

---

## ✅ Server-Side Validation

### Phone Number Validation (E.164)

```javascript
// backend/src/routes/auth.js
const { body, validationResult } = require('express-validator')

router.post('/send-otp', [
  body('phone')
    .trim()
    .isMobilePhone(['en-IN'], { strictMode: false })
    .withMessage('Please provide a valid Indian phone number')
    .customSanitizer(value => {
      // Normalize phone number to E.164 format
      let phone = value.replace(/\D/g, '') // Remove non-digits
      if (phone.startsWith('0')) {
        phone = phone.substring(1) // Remove leading 0
      }
      if (!phone.startsWith('91')) {
        phone = '91' + phone // Add country code
      }
      return '+' + phone
    })
    .matches(/^\+91[6-9]\d{9}$/)
    .withMessage('Phone must be a valid Indian mobile number')
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    })
  }
  
  const { phone } = req.body
  // phone is now validated and normalized
})
```

### File Upload Validation

```javascript
// backend/src/middleware/fileValidation.js
const validateFile = (req, res, next) => {
  const allowedMimeTypes = [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png'
  ]
  
  const maxSize = 10 * 1024 * 1024 // 10MB
  
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No file provided'
    })
  }
  
  // Check file type
  if (!allowedMimeTypes.includes(req.file.mimetype)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid file type. Only PDF, JPG, PNG allowed'
    })
  }
  
  // Check file size
  if (req.file.size > maxSize) {
    return res.status(400).json({
      success: false,
      message: 'File size exceeds 10MB limit'
    })
  }
  
  // Check file extension
  const allowedExtensions = ['.pdf', '.jpg', '.jpeg', '.png']
  const ext = path.extname(req.file.originalname).toLowerCase()
  
  if (!allowedExtensions.includes(ext)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid file extension'
    })
  }
  
  next()
}
```

---

## 📝 Additional Notes

### Environment Variables

Always use environment variables for sensitive data:

```javascript
// Never hardcode secrets
const secret = process.env.JWT_SECRET // ✅ Correct

const secret = 'my-secret' // ❌ Never do this
```

### Error Handling

Always handle errors gracefully:

```javascript
try {
  await someAsyncOperation()
} catch (error) {
  console.error('Error:', error.message)
  // Log error
  // Return user-friendly message
  res.status(500).json({
    success: false,
    message: 'An error occurred'
  })
}
```

### Database Indexes

Add indexes for frequently queried fields:

```javascript
// User model
userSchema.index({ phone: 1 }, { unique: true })

// Product model
productSchema.index({ name: 'text', description: 'text' })

// Order model
orderSchema.index({ user: 1, createdAt: -1 })
```

### Security Headers

Use Helmet.js for security headers:

```javascript
const helmet = require('helmet')

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true
  }
}))
```

---

## 🎯 Quick Checklist

- [ ] OTPs hashed with bcrypt before storing
- [ ] Rate limiting implemented (Redis or MongoDB)
- [ ] JWT tokens have appropriate expiration times
- [ ] Refresh tokens stored as HttpOnly cookies
- [ ] Access tokens stored in memory (not localStorage)
- [ ] File uploads validated for type and size
- [ ] Phone numbers validated using E.164 format
- [ ] Server-side validation on all inputs
- [ ] Environment variables for all secrets
- [ ] Error handling in place
- [ ] Security headers configured
- [ ] Database indexes added


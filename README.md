# MediShop - Medical E-commerce Platform

A comprehensive MERN stack application for medical e-commerce, inspired by WellnessForever, Tata 1mg, and PharmEasy. Built with modern technologies and best practices.

## 🏗️ Architecture

```
medical-shop/
├── frontend/          # React + Vite + Tailwind CSS
├── backend/           # Node.js + Express + Mongoose
├── infra/            # Infrastructure configurations
├── docker-compose.yml # Docker orchestration
└── README.md
```

## ✨ Features

### 🔐 Authentication
- Phone number OTP login
- JWT-based session management
- Secure passwordless authentication

### 🛍️ Core Features
- **Product Catalog**: Browse medicines and health products
- **Smart Search**: Search by name, category, or symptoms
- **Shopping Cart**: Add, update, and manage cart items
- **Order Management**: Track orders from placement to delivery
- **Prescription Upload**: Upload and manage prescriptions
- **User Profile**: Manage personal information and preferences

### 🎯 Product Categories
- Prescription Medicines
- OTC Medicines
- Wellness Products
- Personal Care
- Health Supplements
- Baby Care
- Medical Devices
- Ayurvedic Products

### 👨‍💼 Admin Features
- Product management
- Order processing
- User management
- Analytics dashboard

## 🚀 Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **Multer** - File upload handling
- **Express Validator** - Input validation

### Database & Cache
- **MongoDB** - Primary database
- **Redis** - Caching and session storage

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **GitHub Actions** - CI/CD pipeline
- **Nginx** - Reverse proxy and load balancer

## 📋 Prerequisites

- Node.js 18+ 
- Docker & Docker Compose
- MongoDB (or use Docker)
- Redis (optional, can use Docker)

## 🛠️ Environment Variables

### Frontend (.env)
```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

### Backend (.env)
```bash
# Server Configuration
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/medical-shop

# JWT
JWT_SECRET=your-super-secret-jwt-key-here

# Redis (Optional)
REDIS_URL=redis://localhost:6379

# SMS Service (Twilio)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number

# Email Service (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Cloud Storage (Optional)
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Payment Gateway (Optional)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
```

## 🚀 Quick Start

### Option 1: Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medical-shop
   ```

2. **Create environment files**
   ```bash
   # Backend
   cp backend/env.example backend/.env
   # Edit backend/.env with your configuration
   
   # Frontend
   cp frontend/env.example frontend/.env
   # Edit frontend/.env with your configuration
   
   # Infrastructure
   cp infra/.env.example infra/.env  # Optional
   ```

3. **Start all services with Docker Compose**
   ```bash
   # Navigate to infra directory
   cd infra
   
   # Development mode (with dev server)
   docker-compose --profile dev up --build
   
   # Production mode (with built assets)
   docker-compose --profile prod up --build
   
   # Or detached mode
   docker-compose --profile prod up -d --build
   ```

4. **Access the application**
   - **Development:**
     - Frontend: http://localhost:5173 (Vite dev server)
     - Backend API: http://localhost:4000/api
   - **Production:**
     - Frontend: http://localhost:3000
     - Backend API: http://localhost:4000/api
   - **Database:**
     - MongoDB: localhost:27017
     - Redis: localhost:6379

5. **Useful commands**
   ```bash
   # View logs
   docker-compose logs -f
   
   # Stop services
   docker-compose down
   
   # Stop and remove volumes (fresh start)
   docker-compose down -v
   
   # Rebuild specific service
   docker-compose build backend
   
   # Check service status
   docker-compose ps
   ```

6. **Seed the database**
   ```bash
   # Exec into backend container
   docker-compose exec backend npm run seed
   ```

### Option 2: Local Development

1. **Clone and setup**
   ```bash
   git clone <repository-url>
   cd medical-shop
   ```

2. **Backend setup**
   ```bash
   cd backend
   npm install
   cp env.example .env
   # Edit .env with your configuration
   npm run dev
   ```

3. **Frontend setup**
   ```bash
   cd frontend
   npm install
   cp env.example .env
   # Edit .env with your configuration
   npm run dev
   ```

4. **Start MongoDB** (if not using Docker)
   ```bash
   mongod
   ```

## 📱 Development Commands

### Frontend
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend
```bash
cd backend
npm run dev          # Start with nodemon
npm start            # Start production server
npm test             # Run tests
```

### Docker
```bash
docker-compose up -d              # Start all services
docker-compose down               # Stop all services
docker-compose logs -f backend    # View backend logs
docker-compose restart backend    # Restart backend service
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone number
- `POST /api/auth/verify-otp` - Verify OTP and login
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:productId` - Update item quantity
- `DELETE /api/cart/items/:productId` - Remove item from cart

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create order from cart
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/cancel` - Cancel order

### Prescriptions
- `GET /api/prescriptions` - Get user's prescriptions
- `POST /api/prescriptions` - Upload prescription
- `PUT /api/prescriptions/:id` - Update prescription
- `DELETE /api/prescriptions/:id` - Delete prescription

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile
- `DELETE /api/profile` - Delete user account

## 🗄️ Database Schema

### User
```javascript
{
  phoneNumber: String (unique),
  name: String,
  email: String,
  address: String,
  city: String,
  state: String,
  pincode: String,
  isVerified: Boolean,
  role: String (user/admin),
  preferences: Object
}
```

### Product
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  brand: String,
  stock: Number,
  image: String,
  requiresPrescription: Boolean,
  rating: Object
}
```

### Order
```javascript
{
  user: ObjectId,
  orderNumber: String,
  items: Array,
  status: String,
  paymentStatus: String,
  shippingAddress: Object,
  total: Number
}
```

## 🚀 Deployment

### Production Deployment

1. **Set up production environment variables**
2. **Build and push Docker images**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

3. **Configure reverse proxy (Nginx)**
4. **Set up SSL certificates**
5. **Configure monitoring and logging**

### CI/CD Pipeline

The project includes GitHub Actions workflow for:
- Automated testing
- Code quality checks
- Docker image building
- Security scanning
- Automated deployment

## 📊 Roadmap

### Phase 1: Core Features ✅
- [x] User authentication with OTP
- [x] Product catalog and search
- [x] Shopping cart functionality
- [x] Order management
- [x] Prescription upload

### Phase 2: Enhanced Features
- [ ] Payment gateway integration
- [ ] Real-time order tracking
- [ ] Push notifications
- [ ] Advanced search filters
- [ ] Product recommendations

### Phase 3: Admin Panel
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Order processing
- [ ] User management
- [ ] Analytics and reports

### Phase 4: Advanced Features
- [ ] Mobile app (React Native)
- [ ] AI-powered prescription reading
- [ ] Subscription services
- [ ] Multi-vendor support
- [ ] Advanced analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@medishop.com or join our Slack channel.

## 🙏 Acknowledgments

- Inspired by WellnessForever, Tata 1mg, and PharmEasy
- Built with modern web technologies and best practices
- Community-driven development approach





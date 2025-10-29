# Database Seeding Guide

## Quick Start

Run the seed script to populate your database with test data:

```bash
cd backend
npm run seed
```

## What Gets Created

### 1. Admin User
- **Phone**: `9876543210`
- **Role**: `ADMIN`
- **Name**: Admin
- **Email**: admin@medishop.com
- **Verified**: Yes

### 2. Test Users
#### User 1
- **Phone**: `9876543211`
- **Role**: `USER`
- **Name**: John Doe
- **Email**: john@example.com
- **Verified**: Yes

#### User 2
- **Phone**: `9876543212`
- **Role**: `USER`
- **Name**: Jane Smith
- **Email**: jane@example.com
- **Verified**: Yes

### 3. Sample Products (8 total)

#### 1. Paracetamol 500mg Tablet
- **Price**: ₹25 (MRP: ₹30)
- **Stock**: 100 units
- **SKU**: PAR-500-TAB-10
- **Category**: OTC Medicines

#### 2. Vitamin D3 60,000 IU
- **Price**: ₹299 (MRP: ₹350)
- **Stock**: 50 units
- **SKU**: VITD3-60K-4
- **Category**: Health Supplements

#### 3. Cetirizine 10mg Tablet
- **Price**: ₹35 (MRP: ₹40)
- **Stock**: 150 units
- **SKU**: CET-10-TAB-10
- **Category**: Prescription Medicines

#### 4. Hand Sanitizer 200ml
- **Price**: ₹99 (MRP: ₹120)
- **Stock**: 200 units
- **SKU**: HAND-SAN-200
- **Category**: Personal Care

#### 5. Protein Powder 500g
- **Price**: ₹899 (MRP: ₹1,199)
- **Stock**: 75 units
- **SKU**: PROT-500G-VAN
- **Category**: Health Supplements

#### 6. Baby Diapers Size M (Pack of 44)
- **Price**: ₹599 (MRP: ₹699)
- **Stock**: 60 units
- **SKU**: DIA-M-44
- **Category**: Baby Care

#### 7. Blood Pressure Monitor
- **Price**: ₹1,299 (MRP: ₹1,799)
- **Stock**: 30 units
- **SKU**: BP-MON-DIG
- **Category**: Medical Devices

#### 8. Immunity Booster Syrup
- **Price**: ₹199 (MRP: ₹250)
- **Stock**: 100 units
- **SKU**: IMM-SYP-200
- **Category**: Ayurvedic Products

## Usage

### Testing OTP Login

Use the seeded phone numbers to test the OTP authentication flow:

1. Send OTP to a phone number (e.g., `9876543210`)
2. Use the OTP from the server logs (development mode shows OTP in response)
3. Verify and login

### Testing Admin Access

Login with admin credentials:
- **Phone**: `9876543210`
- **Role**: ADMIN

### Testing Products

- All products are active and in stock
- Products cover multiple categories
- Realistic pricing and stock levels

## Re-seeding

To reset and re-seed the database:

```bash
npm run seed
```

The script will:
1. Clear existing data (optional - can be disabled)
2. Create admin user
3. Create test users
4. Insert sample products

## Customization

Edit `backend/scripts/seed.js` to:
- Add more test users
- Add more products
- Change product details
- Modify pricing
- Add different categories

## Troubleshooting

### Index Errors
If you encounter index errors, run:
```bash
node scripts/fix-indexes.js
```

### Database Connection
Make sure your `.env` file has the correct MongoDB URI:
```env
MONGODB_URI=mongodb://localhost:27017/medical-shop
```

### Duplicate Users
If users already exist, they won't be recreated. To force recreation, modify the seed script to delete existing data first.



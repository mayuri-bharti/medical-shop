// MongoDB initialization script
db = db.getSiblingDB('medical-shop');

// Create collections
db.createCollection('users');
db.createCollection('products');
db.createCollection('carts');
db.createCollection('orders');
db.createCollection('prescriptions');

// Create indexes for better performance
db.users.createIndex({ phoneNumber: 1 }, { unique: true });
db.products.createIndex({ name: 'text', description: 'text', brand: 'text' });
db.products.createIndex({ category: 1 });
db.products.createIndex({ price: 1 });
db.products.createIndex({ rating: -1 });
db.orders.createIndex({ user: 1, createdAt: -1 });
db.orders.createIndex({ orderNumber: 1 }, { unique: true });
db.prescriptions.createIndex({ user: 1, createdAt: -1 });

// Insert sample products
db.products.insertMany([
  {
    name: "Paracetamol 500mg",
    description: "Pain reliever and fever reducer",
    price: 25,
    originalPrice: 30,
    category: "OTC Medicines",
    brand: "Generic",
    manufacturer: "Generic Pharma",
    image: "/placeholder-medicine.jpg",
    stock: 100,
    sku: "PAR500",
    requiresPrescription: false,
    dosageForm: "Tablet",
    packSize: "10 tablets",
    isActive: true,
    tags: ["pain", "fever", "headache"],
    rating: { average: 4.5, count: 120 }
  },
  {
    name: "Vitamin D3 60,000 IU",
    description: "Bone and muscle health supplement",
    price: 299,
    category: "Health Supplements",
    brand: "HealthCare Plus",
    manufacturer: "HealthCare Plus",
    image: "/placeholder-medicine.jpg",
    stock: 50,
    sku: "VD360",
    requiresPrescription: false,
    dosageForm: "Capsule",
    packSize: "4 capsules",
    isActive: true,
    tags: ["vitamin", "bone health", "supplement"],
    rating: { average: 4.2, count: 85 }
  },
  {
    name: "Amoxicillin 500mg",
    description: "Antibiotic for bacterial infections",
    price: 45,
    category: "Prescription Medicines",
    brand: "MediCorp",
    manufacturer: "MediCorp Pharmaceuticals",
    image: "/placeholder-medicine.jpg",
    stock: 75,
    sku: "AMX500",
    requiresPrescription: true,
    dosageForm: "Capsule",
    packSize: "10 capsules",
    isActive: true,
    tags: ["antibiotic", "infection", "bacterial"],
    rating: { average: 4.3, count: 65 }
  }
]);

print('Medical Shop database initialized successfully!');





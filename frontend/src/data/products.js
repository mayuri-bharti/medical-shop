export const concernCards = [
  {
    title: 'Bone Joint Care',
    slug: 'bone-joint-care',
    icon: '🦴'
  },
  {
    title: 'Diabetes Care',
    slug: 'diabetes-care',
    icon: '🩸'
  },
  {
    title: 'Eye Care',
    slug: 'eye-care',
    icon: '👀'
  },
  {
    title: 'Fever & Cold',
    slug: 'fever-cold',
    icon: '🌡️'
  },
  {
    title: 'Hair Care',
    slug: 'hair-care',
    icon: '💇‍♀️'
  },
  {
    title: 'Kidney Care',
    slug: 'kidney-care',
    icon: '🫘'
  },
  {
    title: 'Liver Care',
    slug: 'liver-care',
    icon: '🫀'
  },
  {
    title: 'Pain Relief',
    slug: 'pain',
    icon: '🩹'
  }
]

export const browseCategories = [
  {
    title: 'Mom & Baby',
    slug: 'mom-baby',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Elderly Care',
    slug: 'elderly-care',
    image: 'https://images.unsplash.com/photo-1524635962361-d7f8ae9c79b1?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Self Care',
    slug: 'self-care',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf21e?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Home Care',
    slug: 'home-care',
    image: 'https://images.unsplash.com/photo-1581579186987-4c036c36ca76?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Personal Care',
    slug: 'personal-care',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Pet Supplies',
    slug: 'pet-supplies',
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Sexual Wellness',
    slug: 'sexual-wellness',
    image: 'https://images.unsplash.com/photo-1522336572468-97b06e8ef143?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Food & Beverages',
    slug: 'food-beverages',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80'
  }
]

export const products = [
  {
    id: 'prod-1',
    name: 'Shelcal 500 Calcium Tablets',
    brand: 'Shelcal',
    category: 'Elderly Care',
    categorySlug: 'elderly-care',
    subCategory: 'Bone & Joint Care',
    concernSlugs: ['bone-joint-care'],
    price: 245,
    mrp: 270,
    image: 'https://images.unsplash.com/photo-1585386959984-a41552232463?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-2',
    name: 'JointFlex Fast Pain Relief Cream 60g',
    brand: 'JointFlex',
    category: 'Elderly Care',
    categorySlug: 'elderly-care',
    subCategory: 'Bone & Joint Care',
    concernSlugs: ['bone-joint-care', 'pain'],
    price: 315,
    mrp: 349,
    image: 'https://images.unsplash.com/photo-1584467735881-dc5f9e6ae834?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-3',
    name: 'Accu-Chek Active Glucometer Kit',
    brand: 'Accu-Chek',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Diabetes Care',
    concernSlugs: ['diabetes-care'],
    price: 1599,
    mrp: 1799,
    image: 'https://images.unsplash.com/photo-1587502536605-0464ef8fb9c5?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-4',
    name: 'Sugar Free Natura Sweetener 500 Pellets',
    brand: 'Sugar Free',
    category: 'Food & Beverages',
    categorySlug: 'food-beverages',
    subCategory: 'Healthy Essentials',
    concernSlugs: ['diabetes-care'],
    price: 265,
    mrp: 295,
    image: 'https://images.unsplash.com/photo-1582719478250-0552e1be1f3c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-5',
    name: 'Refresh Tears Lubricant Eye Drops 10ml',
    brand: 'Refresh',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Eye Care',
    concernSlugs: ['eye-care'],
    price: 385,
    mrp: 420,
    image: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-6',
    name: 'Tears Naturale II Eye Drops 10ml',
    brand: 'Alcon',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Eye Care',
    concernSlugs: ['eye-care'],
    price: 425,
    mrp: 460,
    image: 'https://images.unsplash.com/photo-1586943355768-95bbf0f74184?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-7',
    name: 'Dolo 650 Pain & Fever Relief Tablets',
    brand: 'Micro Labs',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Fever & Cold',
    concernSlugs: ['fever-cold', 'pain'],
    price: 38,
    mrp: 45,
    image: 'https://images.unsplash.com/photo-1582719478250-0552e1be1f3c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-8',
    name: 'Vicks Vaporub 50ml',
    brand: 'Vicks',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Fever & Cold',
    concernSlugs: ['fever-cold'],
    price: 110,
    mrp: 125,
    image: 'https://images.unsplash.com/photo-1605978547359-09e95e9f6c08?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-9',
    name: 'Mamaearth Onion Hair Oil 150ml',
    brand: 'Mamaearth',
    category: 'Personal Care',
    categorySlug: 'personal-care',
    subCategory: 'Hair Care',
    concernSlugs: ['hair-care'],
    price: 399,
    mrp: 449,
    image: 'https://images.unsplash.com/photo-1598514982842-75010b3431e4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-10',
    name: 'L’Oreal Extraordinary Oil Serum 100ml',
    brand: 'L’Oreal',
    category: 'Personal Care',
    categorySlug: 'personal-care',
    subCategory: 'Hair Care',
    concernSlugs: ['hair-care'],
    price: 549,
    mrp: 599,
    image: 'https://images.unsplash.com/photo-1582719478250-0552e1be1f3c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-11',
    name: 'Himalaya Cystone Tablets 60s',
    brand: 'Himalaya',
    category: 'Elderly Care',
    categorySlug: 'elderly-care',
    subCategory: 'Kidney Support',
    concernSlugs: ['kidney-care'],
    price: 205,
    mrp: 230,
    image: 'https://images.unsplash.com/photo-1598647348785-85d751a48f2a?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-12',
    name: 'Neeri KFT Kidney Care Tonic 200ml',
    brand: 'Aimil',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Kidney Support',
    concernSlugs: ['kidney-care'],
    price: 375,
    mrp: 410,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-13',
    name: 'Himalaya Liv.52 Tablets 100s',
    brand: 'Himalaya',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Liver Support',
    concernSlugs: ['liver-care'],
    price: 175,
    mrp: 195,
    image: 'https://images.unsplash.com/photo-1582719478250-0552e1be1f3c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-14',
    name: 'Dr. Morepen Milk Thistle Capsules 60s',
    brand: 'Dr. Morepen',
    category: 'Health & Fitness',
    categorySlug: 'health-fitness',
    subCategory: 'Liver Support',
    concernSlugs: ['liver-care'],
    price: 799,
    mrp: 899,
    image: 'https://images.unsplash.com/photo-1590402494700-61ebd29f6073?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-15',
    name: 'Volini Pain Relief Spray 60g',
    brand: 'Volini',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Pain Relief',
    concernSlugs: ['pain'],
    price: 239,
    mrp: 265,
    image: 'https://images.unsplash.com/photo-1580281780460-82d277b0c3a5?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-16',
    name: 'Moov Fast Pain Relief Gel 50g',
    brand: 'Moov',
    category: 'Self Care',
    categorySlug: 'self-care',
    subCategory: 'Pain Relief',
    concernSlugs: ['pain'],
    price: 155,
    mrp: 175,
    image: 'https://images.unsplash.com/photo-1516826435360-4d1b58c6e8b4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-17',
    name: 'Nestle Cerelac Wheat Apple Baby Cereal 300g',
    brand: 'Nestle',
    category: 'Mom & Baby',
    categorySlug: 'mom-baby',
    subCategory: 'Baby Food & Formula',
    concernSlugs: ['bone-joint-care'],
    price: 299,
    mrp: 330,
    image: 'https://images.unsplash.com/photo-1581579186987-4c036c36ca76?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-18',
    name: 'Johnson’s Baby Top-to-Toe Wash 500ml',
    brand: "Johnson's",
    category: 'Mom & Baby',
    categorySlug: 'mom-baby',
    subCategory: 'Bath & Hygiene',
    concernSlugs: ['fever-cold'],
    price: 399,
    mrp: 430,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-19',
    name: 'Pampers Premium Care Pants M 46s',
    brand: 'Pampers',
    category: 'Mom & Baby',
    categorySlug: 'mom-baby',
    subCategory: 'Diapers & Wipes',
    concernSlugs: ['pain'],
    price: 999,
    mrp: 1199,
    image: 'https://images.unsplash.com/photo-1612101385310-f5d8b164d177?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-20',
    name: 'Lizol Citrus Disinfectant Surface Cleaner 2L',
    brand: 'Lizol',
    category: 'Home Care',
    categorySlug: 'home-care',
    subCategory: 'All Purpose Cleaners',
    concernSlugs: ['fever-cold'],
    price: 345,
    mrp: 380,
    image: 'https://images.unsplash.com/photo-1580476262798-88d73e01b2ed?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-21',
    name: 'Odonil Zipper Room Freshener Lavender',
    brand: 'Odonil',
    category: 'Home Care',
    categorySlug: 'home-care',
    subCategory: 'Fresheners',
    concernSlugs: ['fever-cold'],
    price: 79,
    mrp: 85,
    image: 'https://images.unsplash.com/photo-1512427691650-1e0c54fbca84?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-22',
    name: 'Pedigree Adult Chicken & Rice Dog Food 3kg',
    brand: 'Pedigree',
    category: 'Pet Supplies',
    categorySlug: 'pet-supplies',
    subCategory: 'Pet Food',
    concernSlugs: [],
    price: 699,
    mrp: 799,
    image: 'https://images.unsplash.com/photo-1601758125946-6ec2e5e8fd89?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-23',
    name: 'Whiskas Adult Mackerel Cat Food 1.2kg',
    brand: 'Whiskas',
    category: 'Pet Supplies',
    categorySlug: 'pet-supplies',
    subCategory: 'Pet Food',
    concernSlugs: [],
    price: 475,
    mrp: 520,
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-24',
    name: 'Durex Extra Thin Condoms 10s',
    brand: 'Durex',
    category: 'Sexual Wellness',
    categorySlug: 'sexual-wellness',
    subCategory: 'Protection',
    concernSlugs: [],
    price: 399,
    mrp: 430,
    image: 'https://images.unsplash.com/photo-1619704383759-39c2f3d6c02f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-25',
    name: 'Carex Strawberry Personal Lubricant 100ml',
    brand: 'Carex',
    category: 'Sexual Wellness',
    categorySlug: 'sexual-wellness',
    subCategory: 'Lubricants',
    concernSlugs: [],
    price: 499,
    mrp: 560,
    image: 'https://images.unsplash.com/photo-1584275141918-6f21c83aa42a?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-26',
    name: 'Horlicks Classic Malt 1kg',
    brand: 'Horlicks',
    category: 'Food & Beverages',
    categorySlug: 'food-beverages',
    subCategory: 'Health Drinks',
    concernSlugs: ['bone-joint-care'],
    price: 525,
    mrp: 565,
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d9f9?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-27',
    name: 'Ensure Complete Balanced Nutrition 400g',
    brand: 'Ensure',
    category: 'Elderly Care',
    categorySlug: 'elderly-care',
    subCategory: 'Nutrition Drinks',
    concernSlugs: ['bone-joint-care', 'liver-care'],
    price: 799,
    mrp: 840,
    image: 'https://images.unsplash.com/photo-1615485737225-9d3b0cd2d0c0?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'prod-28',
    name: 'Dettol Antiseptic Liquid 500ml',
    brand: 'Dettol',
    category: 'Home Care',
    categorySlug: 'home-care',
    subCategory: 'Disinfectants',
    concernSlugs: ['fever-cold'],
    price: 195,
    mrp: 215,
    image: 'https://images.unsplash.com/photo-1582719478250-0552e1be1f3c?auto=format&fit=crop&w=900&q=80'
  }
]

export const categorySections = products.reduce((acc, product) => {
  const existing = acc.get(product.category)
  if (existing) {
    existing.add(product.subCategory)
  } else {
    acc.set(product.category, new Set([product.subCategory]))
  }
  return acc
}, new Map())

export const brandList = Array.from(new Set(products.map((product) => product.brand))).sort()


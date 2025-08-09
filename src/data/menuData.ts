export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  spiceLevel: 'mild' | 'medium' | 'hot' | 'very-hot'
  isVegetarian: boolean
  isPopular: boolean
  ingredients: string[]
}

export const menuCategories = [
  'All',
  'Appetizers',
  'Main Courses',
  'Biryani & Rice',
  'Breads',
  'Desserts',
  'Beverages'
]

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: '1',
    name: 'Chicken Samosas',
    description: 'Crispy triangular pastries filled with spiced minced chicken, onions, and fresh herbs',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    category: 'Appetizers',
    spiceLevel: 'medium',
    isVegetarian: false,
    isPopular: true,
    ingredients: ['Chicken', 'Onions', 'Spices', 'Pastry']
  },
  {
    id: '2',
    name: 'Vegetable Pakoras',
    description: 'Mixed vegetable fritters served with mint and tamarind chutneys',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
    category: 'Appetizers',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: false,
    ingredients: ['Mixed Vegetables', 'Gram Flour', 'Spices']
  },
  {
    id: '3',
    name: 'Seekh Kebabs',
    description: 'Grilled minced lamb skewers with aromatic spices and herbs',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
    category: 'Appetizers',
    spiceLevel: 'hot',
    isVegetarian: false,
    isPopular: true,
    ingredients: ['Minced Lamb', 'Onions', 'Garlic', 'Ginger', 'Spices']
  },

  // Main Courses
  {
    id: '4',
    name: 'Chicken Karahi',
    description: 'Traditional chicken curry cooked in a wok with tomatoes, ginger, and aromatic spices',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
    category: 'Main Courses',
    spiceLevel: 'hot',
    isVegetarian: false,
    isPopular: true,
    ingredients: ['Chicken', 'Tomatoes', 'Ginger', 'Garlic', 'Spices']
  },
  {
    id: '5',
    name: 'Lamb Nihari',
    description: 'Slow-cooked lamb stew with rich gravy, traditionally eaten for breakfast',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    category: 'Main Courses',
    spiceLevel: 'medium',
    isVegetarian: false,
    isPopular: true,
    ingredients: ['Lamb', 'Wheat Flour', 'Ginger', 'Garlic', 'Traditional Spices']
  },
  {
    id: '6',
    name: 'Palak Paneer',
    description: 'Creamy spinach curry with cottage cheese cubes and aromatic spices',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=400&h=300&fit=crop',
    category: 'Main Courses',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: false,
    ingredients: ['Spinach', 'Paneer', 'Cream', 'Onions', 'Spices']
  },
  {
    id: '7',
    name: 'Beef Haleem',
    description: 'Rich and hearty lentil stew with tender beef, slow-cooked to perfection',
    price: 17.99,
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop',
    category: 'Main Courses',
    spiceLevel: 'medium',
    isVegetarian: false,
    isPopular: true,
    ingredients: ['Beef', 'Mixed Lentils', 'Wheat', 'Ginger', 'Garlic']
  },

  // Biryani & Rice
  {
    id: '8',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice layered with spiced chicken and saffron',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400&h=300&fit=crop',
    category: 'Biryani & Rice',
    spiceLevel: 'medium',
    isVegetarian: false,
    isPopular: true,
    ingredients: ['Basmati Rice', 'Chicken', 'Saffron', 'Yogurt', 'Biryani Spices']
  },
  {
    id: '9',
    name: 'Mutton Biryani',
    description: 'Premium basmati rice with tender mutton pieces and traditional spices',
    price: 21.99,
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400&h=300&fit=crop',
    category: 'Biryani & Rice',
    spiceLevel: 'hot',
    isVegetarian: false,
    isPopular: true,
    ingredients: ['Basmati Rice', 'Mutton', 'Saffron', 'Fried Onions', 'Spices']
  },
  {
    id: '10',
    name: 'Vegetable Biryani',
    description: 'Fragrant rice with mixed vegetables and aromatic spices',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
    category: 'Biryani & Rice',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: false,
    ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Saffron', 'Cashews', 'Raisins']
  },

  // Breads
  {
    id: '11',
    name: 'Garlic Naan',
    description: 'Soft leavened bread topped with garlic and fresh coriander',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    category: 'Breads',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: true,
    ingredients: ['Flour', 'Yogurt', 'Garlic', 'Coriander']
  },
  {
    id: '12',
    name: 'Tandoori Roti',
    description: 'Traditional whole wheat bread baked in clay oven',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop',
    category: 'Breads',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: false,
    ingredients: ['Whole Wheat Flour', 'Water', 'Salt']
  },

  // Desserts
  {
    id: '13',
    name: 'Gulab Jamun',
    description: 'Soft milk dumplings in rose-flavored sugar syrup',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    category: 'Desserts',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: true,
    ingredients: ['Milk Powder', 'Rose Water', 'Sugar', 'Cardamom']
  },
  {
    id: '14',
    name: 'Kheer',
    description: 'Creamy rice pudding with cardamom, pistachios, and almonds',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    category: 'Desserts',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: false,
    ingredients: ['Rice', 'Milk', 'Sugar', 'Cardamom', 'Nuts']
  },

  // Beverages
  {
    id: '15',
    name: 'Mango Lassi',
    description: 'Refreshing yogurt drink blended with sweet mangoes',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=300&fit=crop',
    category: 'Beverages',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: true,
    ingredients: ['Yogurt', 'Mango', 'Sugar', 'Cardamom']
  },
  {
    id: '16',
    name: 'Kashmiri Chai',
    description: 'Pink tea with cardamom, cinnamon, and crushed almonds',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
    category: 'Beverages',
    spiceLevel: 'mild',
    isVegetarian: true,
    isPopular: false,
    ingredients: ['Green Tea', 'Milk', 'Cardamom', 'Cinnamon', 'Almonds']
  }
]

export const testimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    rating: 5,
    comment: 'Absolutely incredible food! The chicken karahi was perfectly spiced and the naan was fresh and warm. Best Pakistani restaurant in the city!',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Ahmed Hassan',
    rating: 5,
    comment: 'Authentic flavors that remind me of home. The biryani is exceptional and the service is always friendly and prompt.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Maria Rodriguez',
    rating: 5,
    comment: 'The atmosphere is warm and welcoming. Every dish we tried was bursting with flavor. Highly recommend the lamb nihari!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '4',
    name: 'David Chen',
    rating: 5,
    comment: 'Outstanding food and excellent service. The seekh kebabs were perfectly grilled and the mango lassi was refreshing.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  }
]

export const galleryImages = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop',
    alt: 'Delicious Pakistani curry',
    category: 'food'
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800&h=600&fit=crop',
    alt: 'Aromatic biryani',
    category: 'food'
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
    alt: 'Restaurant interior',
    category: 'restaurant'
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop',
    alt: 'Cozy dining area',
    category: 'restaurant'
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=600&fit=crop',
    alt: 'Fresh naan bread',
    category: 'food'
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=600&fit=crop',
    alt: 'Traditional desserts',
    category: 'food'
  }
]

import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    price: 299.99,
    originalPrice: 399.99,
    description: 'Premium wireless headphones with industry-leading noise cancellation technology. Perfect for travel, work, and daily use.',
    image: 'https://images.pexels.com/photos/3394658/pexels-photo-3394658.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Electronics',
    rating: 4.8,
    reviewCount: 1247,
    inStock: true,
    tags: ['wireless', 'noise-canceling', 'premium']
  },
  {
    id: '2',
    name: 'Organic Cotton Comfort T-Shirt',
    price: 39.99,
    description: 'Soft, sustainable, and stylish. Made from 100% organic cotton for ultimate comfort and environmental responsibility.',
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Clothing',
    rating: 4.6,
    reviewCount: 892,
    inStock: true,
    tags: ['organic', 'cotton', 'sustainable']
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    price: 199.99,
    originalPrice: 249.99,
    description: 'Track your fitness goals with GPS, heart rate monitoring, and 7-day battery life. Water-resistant and stylish.',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Electronics',
    rating: 4.7,
    reviewCount: 2156,
    inStock: true,
    tags: ['fitness', 'smartwatch', 'gps']
  },
  {
    id: '4',
    name: 'Minimalist Leather Backpack',
    price: 89.99,
    description: 'Handcrafted genuine leather backpack with laptop compartment. Perfect blend of style and functionality for professionals.',
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Accessories',
    rating: 4.9,
    reviewCount: 567,
    inStock: true,
    tags: ['leather', 'minimalist', 'professional']
  },
  {
    id: '5',
    name: 'Gourmet Coffee Beans - Medium Roast',
    price: 24.99,
    description: 'Freshly roasted single-origin coffee beans from Colombian highlands. Rich, smooth, and perfectly balanced flavor profile.',
    image: 'https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Food',
    rating: 4.8,
    reviewCount: 324,
    inStock: true,
    tags: ['coffee', 'gourmet', 'single-origin']
  },
  {
    id: '6',
    name: 'Wireless Charging Pad',
    price: 49.99,
    originalPrice: 69.99,
    description: 'Fast wireless charging for all Qi-enabled devices. Sleek design with LED indicators and overheat protection.',
    image: 'https://images.pexels.com/photos/4219861/pexels-photo-4219861.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 789,
    inStock: true,
    tags: ['wireless', 'charging', 'qi-enabled']
  },
  {
    id: '7',
    name: 'Artisan Ceramic Mug Set',
    price: 34.99,
    description: 'Handcrafted ceramic mugs with unique glazing. Set of 2 mugs perfect for coffee lovers and gift giving.',
    image: 'https://images.pexels.com/photos/6347707/pexels-photo-6347707.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Home',
    rating: 4.7,
    reviewCount: 445,
    inStock: true,
    tags: ['ceramic', 'handcrafted', 'artisan']
  },
  {
    id: '8',
    name: 'Premium Yoga Mat',
    price: 79.99,
    description: 'Eco-friendly TPE yoga mat with superior grip and cushioning. Non-slip surface for all types of yoga practice.',
    image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Sports',
    rating: 4.6,
    reviewCount: 1123,
    inStock: true,
    tags: ['yoga', 'eco-friendly', 'non-slip']
  }
];

export const categories = [
  'All',
  'Electronics',
  'Clothing',
  'Accessories',
  'Food',
  'Home',
  'Sports'
];
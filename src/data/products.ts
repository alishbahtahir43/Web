import { Product } from '../types/Product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic Pullover Hoodie',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/794062/pexels-photo-794062.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Gray', 'White'],
    description: 'Premium cotton blend pullover hoodie with adjustable drawstring hood and kangaroo pocket. Perfect for casual wear and layering.',
    features: ['80% Cotton 20% Polyester', 'Adjustable Hood', 'Kangaroo Pocket', 'Ribbed Cuffs', 'Machine Washable'],
    inStock: true,
    rating: 4.5,
    reviews: 128
  },
  {
    id: '2',
    name: 'Oversized Comfort Hoodie',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Lavender', 'Cream', 'Black'],
    description: 'Ultra-soft oversized hoodie with dropped shoulders and relaxed fit. Made from premium fleece for maximum comfort.',
    features: ['Premium Fleece', 'Oversized Fit', 'Dropped Shoulders', 'Soft Interior', 'Durable Construction'],
    inStock: true,
    rating: 4.8,
    reviews: 89
  },
  {
    id: '3',
    name: 'Kids Fun Print Hoodie',
    price: 39.99,
    image: 'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'kids',
    sizes: ['2T', '3T', '4T', '5T', '6T', '7T'],
    colors: ['Blue', 'Red', 'Green', 'Purple'],
    description: 'Colorful and comfortable hoodie designed for active kids. Features fun prints and durable construction for everyday play.',
    features: ['100% Cotton', 'Fun Graphics', 'Easy Care', 'Comfortable Fit', 'Reinforced Seams'],
    inStock: true,
    rating: 4.6,
    reviews: 156
  },
  {
    id: '4',
    name: 'Zip-Up Athletic Hoodie',
    price: 94.99,
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/1040498/pexels-photo-1040498.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Charcoal', 'Forest Green'],
    description: 'Performance zip-up hoodie with moisture-wicking technology. Perfect for workouts and active lifestyle.',
    features: ['Moisture-Wicking', 'Full Zip', 'Athletic Fit', 'Thumb Holes', 'Reflective Details'],
    inStock: true,
    rating: 4.3,
    reviews: 94
  },
  {
    id: '5',
    name: 'Cropped Fashion Hoodie',
    price: 69.99,
    image: 'https://images.pexels.com/photos/1078958/pexels-photo-1078958.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1078958/pexels-photo-1078958.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/914668/pexels-photo-914668.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Beige', 'Dusty Rose', 'Sage Green'],
    description: 'Trendy cropped hoodie with modern silhouette. Perfect for layering and creating stylish casual looks.',
    features: ['Cropped Length', 'Modern Fit', 'Soft Cotton Blend', 'Adjustable Hood', 'Stylish Design'],
    inStock: true,
    rating: 4.7,
    reviews: 203
  },
  {
    id: '6',
    name: 'Rainbow Unicorn Hoodie',
    price: 44.99,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'kids',
    sizes: ['2T', '3T', '4T', '5T', '6T'],
    colors: ['Rainbow', 'Pink', 'Purple', 'Blue'],
    description: 'Magical unicorn-themed hoodie that kids absolutely love. Features sparkly details and super soft fabric.',
    features: ['Unicorn Design', 'Sparkly Details', 'Super Soft', 'Machine Washable', 'Fun Colors'],
    inStock: true,
    rating: 4.9,
    reviews: 267
  },
  {
    id: '7',
    name: 'Premium Heavyweight Hoodie',
    price: 109.99,
    image: 'https://images.pexels.com/photos/1040498/pexels-photo-1040498.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1040498/pexels-photo-1040498.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Charcoal', 'Burgundy', 'Olive'],
    description: 'Premium heavyweight hoodie crafted from the finest materials. Built to last with superior comfort and style.',
    features: ['Heavyweight Cotton', 'Premium Quality', 'Reinforced Construction', 'Luxury Feel', 'Lifetime Durability'],
    inStock: true,
    rating: 4.8,
    reviews: 145
  },
  {
    id: '8',
    name: 'Tie-Dye Vintage Hoodie',
    price: 74.99,
    image: 'https://images.pexels.com/photos/794062/pexels-photo-794062.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/794062/pexels-photo-794062.jpeg?auto=compress&cs=tinysrgb&w=500',
      'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=500'
    ],
    category: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Blue Tie-Dye', 'Pink Tie-Dye', 'Purple Tie-Dye', 'Green Tie-Dye'],
    description: 'Vintage-inspired tie-dye hoodie with unique patterns. Each piece is individually dyed for a one-of-a-kind look.',
    features: ['Unique Tie-Dye', 'Vintage Style', 'Individual Patterns', 'Soft Cotton', 'Retro Vibes'],
    inStock: true,
    rating: 4.4,
    reviews: 178
  }
];
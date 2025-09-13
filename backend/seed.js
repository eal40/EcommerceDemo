const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    stock: 25,
    featured: true
  },
  {
    name: 'Smart Watch Series X',
    description: 'Advanced smartwatch with health monitoring, GPS, and cellular connectivity. Track your fitness and stay connected.',
    price: 399.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    stock: 15,
    featured: true
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Comfortable and adjustable office chair with lumbar support. Ideal for long work sessions and home offices.',
    price: 299.99,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    stock: 10,
    featured: false
  },
  {
    name: 'Coffee Maker Deluxe',
    description: 'Programmable coffee maker with thermal carafe and multiple brew settings. Start your day right with perfect coffee.',
    price: 89.99,
    category: 'Appliances',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    stock: 20,
    featured: true
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip yoga mat made from eco-friendly materials. Perfect for yoga, pilates, and floor exercises.',
    price: 49.99,
    category: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
    stock: 30,
    featured: false
  },
  {
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design for your desk or nightstand.',
    price: 29.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400',
    stock: 40,
    featured: false
  },
  {
    name: 'Leather Wallet',
    description: 'Genuine leather wallet with RFID protection and multiple card slots. Timeless design that lasts.',
    price: 79.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    stock: 35,
    featured: false
  },
  {
    name: 'Desk Lamp LED',
    description: 'Adjustable LED desk lamp with touch controls and multiple brightness levels. Energy-efficient and modern design.',
    price: 69.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    stock: 18,
    featured: true
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    console.log('Cleared existing products');

    await User.deleteMany({});
    console.log('Cleared existing users');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted successfully');

    // Create demo user
    const demoUser = new User({
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'demo123'
    });
    await demoUser.save();
    console.log('Demo user created: demo@example.com / demo123');

    console.log('Database seeded successfully!');
    console.log('\n🚀 Demo Credentials:');
    console.log('Email: demo@example.com');
    console.log('Password: demo123');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run the seed function
seedDatabase();
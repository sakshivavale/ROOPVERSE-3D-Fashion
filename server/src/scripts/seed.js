import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Product } from '../models/Product.js';

const seedDatabase = async () => {
  await connectDB();

  // Seed sample products if none exist
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany([
      {
        name: 'Classic Rose Dress',
        description: 'Elegant evening dress with tailored silhouette.',
        category: 'Women',
        price: 2499,
        sizes: ['S', 'M', 'L'],
        colours: ['Rose', 'Black'],
        stock: 15,
        modelUrl: '/models/rose-dress.glb',
      },
      {
        name: 'Urban Linen Jacket',
        description: 'Lightweight breathable jacket for everyday style.',
        category: 'Men',
        price: 3199,
        sizes: ['M', 'L', 'XL'],
        colours: ['Sand', 'Navy'],
        stock: 10,
        modelUrl: '/models/linen-jacket.glb',
      },
    ]);
    console.log('Seeded sample products.');
  }

  // Seed demo customer if not present
  const demoEmail = 'demo@roopverse.com';
  const existingUser = await User.findOne({ email: demoEmail });
  if (!existingUser) {
    const passwordHash = await bcrypt.hash('DemoPass123!', 12);
    await User.create({
      name: 'Demo Shopper',
      email: demoEmail,
      passwordHash,
      role: 'customer',
    });
    console.log('Seeded demo user: demo@roopverse.com / DemoPass123!');
  }

  process.exit(0);
};

seedDatabase().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});

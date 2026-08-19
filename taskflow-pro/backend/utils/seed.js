// Optional helper: seeds a demo user with a few sample tasks.
// Run with: npm run seed  (make sure MONGO_URI is set in backend/.env)
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Task from '../models/Task.js';
import Category from '../models/Category.js';

dotenv.config();

const DEFAULT_CATEGORIES = [
  { name: 'Work', color: '#6366f1' },
  { name: 'Personal', color: '#10b981' },
  { name: 'College', color: '#f59e0b' },
  { name: 'Shopping', color: '#ec4899' },
  { name: 'Health', color: '#ef4444' },
  { name: 'Learning', color: '#0ea5e9' },
];

const run = async () => {
  await connectDB();

  const email = 'demo@taskflowpro.com';
  await User.deleteOne({ email });
  const user = await User.create({ name: 'Demo User', email, password: 'demo1234' });

  await Category.deleteMany({ user: user._id });
  await Category.insertMany(DEFAULT_CATEGORIES.map((c) => ({ ...c, user: user._id, isDefault: true })));

  const today = new Date();
  const addDays = (n) => new Date(today.getTime() + n * 24 * 60 * 60 * 1000);

  await Task.deleteMany({ user: user._id });
  await Task.insertMany([
    {
      user: user._id,
      title: 'Finish onboarding docs',
      description: 'Write the getting-started guide for new hires.',
      category: 'Work',
      priority: 'High',
      status: 'In Progress',
      dueDate: addDays(1),
    },
    {
      user: user._id,
      title: 'Grocery shopping',
      description: 'Milk, eggs, bread, vegetables.',
      category: 'Shopping',
      priority: 'Low',
      status: 'To Do',
      dueDate: addDays(2),
    },
    {
      user: user._id,
      title: 'Complete React assignment',
      category: 'College',
      priority: 'High',
      status: 'To Do',
      dueDate: addDays(-1),
    },
    {
      user: user._id,
      title: 'Morning run',
      category: 'Health',
      priority: 'Medium',
      status: 'Completed',
      dueDate: addDays(-2),
    },
  ]);

  console.log('Seed complete. Login with demo@taskflowpro.com / demo1234');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

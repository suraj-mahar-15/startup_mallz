require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const seeds = [
  {
    name: 'TaskFlow Pro',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
    shortDescription: 'AI-powered task manager for startup teams. Get more done in less time.',
    description: 'TaskFlow Pro is an intelligent task management platform designed for fast-moving startup teams. It uses AI to prioritize your tasks, predict bottlenecks, and automate routine workflows. Integrate with Slack, GitHub, Notion, and 50+ tools.',
    price: '₹999/mo',
    buyLink: 'https://example.com/taskflow',
    startupName: 'TaskFlow Inc.',
    category: 'Productivity',
    featured: true
  },
  {
    name: 'ShipKit',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    shortDescription: 'Full-stack SaaS boilerplate. Ship your product in days, not months.',
    description: 'ShipKit gives you a production-ready SaaS boilerplate with auth, billing, team management, and analytics baked in. Built with Next.js, Prisma, Stripe, and Tailwind CSS.',
    price: '$149 one-time',
    buyLink: 'https://example.com/shipkit',
    startupName: 'ShipKit Labs',
    category: 'Developer Tools',
    featured: true
  },
  {
    name: 'DesignVault',
    image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80',
    shortDescription: '10,000+ UI components and design assets for Figma.',
    description: 'DesignVault is the ultimate resource pack for designers and developers. Includes UI kits, icon sets, illustration packs, and Figma templates — all crafted with a consistent design system.',
    price: '₹2,499',
    buyLink: 'https://example.com/designvault',
    startupName: 'Pixel Studio',
    category: 'Design',
    featured: false
  },
  {
    name: 'LaunchPad CRM',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    shortDescription: 'Lightweight CRM built for indie hackers and solopreneurs.',
    description: 'LaunchPad CRM is a no-bloat customer relationship manager for solo founders and small teams. Track leads, send follow-ups, and close deals — all from a single clean interface.',
    price: 'Free / $19/mo',
    buyLink: 'https://example.com/launchpadcrm',
    startupName: 'LaunchPad HQ',
    category: 'SaaS',
    featured: false
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    await Product.deleteMany({});
    await Product.insertMany(seeds);
    console.log(`✅ Seeded ${seeds.length} products`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

seed();

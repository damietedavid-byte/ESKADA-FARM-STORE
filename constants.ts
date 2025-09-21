import { Product, BlogPost, Category, CategoryPreviewData } from './types';

// PERMANENT IMAGE URLS - Mapped from user-provided images.
export const IMG_HERO = 'https://i.imgur.com/gC510r5.jpeg';
const IMG_CATFISH_LIVE = 'https://i.imgur.com/r62u4oH.jpeg';
const IMG_CATFISH_SMOKED = 'https://i.imgur.com/A600n0r.jpeg';
const IMG_PALM_OIL = 'https://i.imgur.com/z0J2fGj.jpeg';
const IMG_PALM_KERNEL_OIL = 'https://i.imgur.com/2s42F5L.jpeg';
const IMG_PALM_KERNELS = 'https://i.imgur.com/1E4jI3G.jpeg';
const IMG_PINEAPPLES = 'https://i.imgur.com/x0qL4J4.jpeg';
const IMG_PAWPAW = 'https://i.imgur.com/yE4oG7H.jpeg';
const IMG_GUAVAS = 'https://i.imgur.com/z8Yv1m1.jpeg';
const IMG_TOMATOES = 'https://i.imgur.com/gS9k2yN.jpeg';
const IMG_ONIONS = 'https://i.imgur.com/l5e8X4v.jpeg';
const IMG_OKRA = 'https://i.imgur.com/tI2w8Uv.jpeg';
const IMG_PEPPERS = 'https://i.imgur.com/9v1x3fX.jpeg';
const IMG_CONSULTATION = 'https://i.imgur.com/0i8q6lY.jpeg';
const IMG_ECOMMERCE = 'https://i.imgur.com/z5K5f3w.jpeg';
const IMG_CAT_PREVIEW_PALM = 'https://i.imgur.com/y1v2e3r.jpeg';
const IMG_CAT_PREVIEW_FRUITS = 'https://i.imgur.com/n7q3v5w.jpeg';


export const PRODUCTS: Product[] = [
  // Fish Farm
  {
    id: 'ff-01',
    name: 'Fresh Catfish (Live)',
    description: 'Sustainably farmed, healthy live catfish, perfect for fresh pepper soup or grilling. Sold per kg.',
    price: 3500,
    category: Category.FISH,
    imageUrl: IMG_CATFISH_LIVE,
    stock: 50,
  },
  {
    id: 'ff-02',
    name: 'Smoked Catfish (Large)',
    description: 'Expertly smoked and dried catfish, adding a rich, savory flavor to your traditional soups and stews. Pack of 3.',
    price: 5000,
    category: Category.FISH,
    imageUrl: IMG_CATFISH_SMOKED,
    stock: 100,
  },
  // Palm Products
  {
    id: 'pp-01',
    name: 'Premium Palm Oil',
    description: '100% pure, unadulterated red palm oil, rich in vitamins and authentic flavor. Cold-pressed to preserve nutrients. 1 Litre.',
    price: 2500,
    category: Category.PALM,
    imageUrl: IMG_PALM_OIL,
    stock: 200,
  },
  {
    id: 'pp-02',
    name: 'Palm Kernel Oil',
    description: 'Traditional black palm kernel oil, known for its therapeutic and cosmetic benefits. 500ml bottle.',
    price: 1800,
    category: Category.PALM,
    imageUrl: IMG_PALM_KERNEL_OIL,
    stock: 80,
  },
  {
    id: 'pp-03',
    name: 'Palm Kernels',
    description: 'High-quality, dried palm kernels ready for processing. Sold per 5kg bag.',
    price: 4000,
    category: Category.PALM,
    imageUrl: IMG_PALM_KERNELS,
    stock: 45,
  },
  // Fruits
  {
    id: 'fr-01',
    name: 'Sweet Pineapples',
    description: 'Juicy and sweet pineapples, freshly harvested from our farms. Sold individually.',
    price: 1200,
    category: Category.FRUITS,
    imageUrl: IMG_PINEAPPLES,
    stock: 150,
  },
  {
    id: 'fr-02',
    name: 'Ripe Pawpaw',
    description: 'Large, ripe pawpaw (papaya) with sweet, orange flesh. A great source of vitamins.',
    price: 800,
    category: Category.FRUITS,
    imageUrl: IMG_PAWPAW,
    stock: 120,
  },
  {
    id: 'fr-03',
    name: 'Fresh Guavas',
    description: 'Aromatic and sweet guavas, perfect for eating fresh or making juice. Pack of 5.',
    price: 1000,
    category: Category.FRUITS,
    imageUrl: IMG_GUAVAS,
    stock: 90,
  },
  // Vegetables
  {
    id: 'vg-01',
    name: 'Fresh Tomatoes',
    description: 'Plump, red tomatoes, ideal for stews, sauces, and salads. Sold per kg.',
    price: 1500,
    category: Category.VEGETABLES,
    imageUrl: IMG_TOMATOES,
    stock: 300,
  },
  {
    id: 'vg-02',
    name: 'Onions (Red)',
    description: 'Crisp and pungent red onions, a staple for any Nigerian kitchen. Sold per kg.',
    price: 1300,
    category: Category.VEGETABLES,
    imageUrl: IMG_ONIONS,
    stock: 400,
  },
  {
    id: 'vg-03',
    name: 'Okra',
    description: 'Fresh and tender okra pods, perfect for making delicious Okra soup. 500g bunch.',
    price: 700,
    category: Category.VEGETABLES,
    imageUrl: IMG_OKRA,
    stock: 180,
  },
   {
    id: 'vg-04',
    name: 'Fresh Peppers (Atarodo)',
    description: 'Spicy and flavorful scotch bonnet peppers to give your dishes that authentic kick. 250g pack.',
    price: 900,
    category: Category.VEGETABLES,
    imageUrl: IMG_PEPPERS,
    stock: 250,
  },
  // Services
  {
    id: 'sv-01',
    name: 'Agribusiness Consultation',
    description: 'One-hour expert consultation on setting up and scaling your agribusiness venture. We cover farm management, market entry, and funding strategies.',
    price: 50000,
    category: Category.SERVICES,
    imageUrl: IMG_CONSULTATION,
    stock: 10,
  },
];

export const CATEGORY_PREVIEWS: CategoryPreviewData[] = [
  { name: Category.FISH, imageUrl: IMG_CATFISH_LIVE },
  { name: Category.PALM, imageUrl: IMG_CAT_PREVIEW_PALM },
  { name: Category.FRUITS, imageUrl: IMG_CAT_PREVIEW_FRUITS },
  { name: Category.VEGETABLES, imageUrl: IMG_ECOMMERCE },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'The Golden Crop: Maximizing Your Palm Oil Yield',
    author: 'Dr. Ada Okoro',
    date: 'July 15, 2024',
    excerpt: 'Palm oil is a cornerstone of Nigerian agriculture. In this post, we explore modern techniques to boost your harvest and improve oil quality...',
    content: '<p>Palm oil is a cornerstone of Nigerian agriculture. In this post, we explore modern techniques to boost your harvest and improve oil quality. From selecting the right seedlings to implementing efficient harvesting practices, we cover it all.</p><p>Understanding soil composition is the first step. We recommend regular soil testing to determine nutrient levels. This allows for targeted fertilization, which not only improves yield but also reduces waste and environmental impact.</p><p>Another key factor is pest control. Integrated Pest Management (IPM) is a sustainable approach that combines biological, cultural, and chemical practices to manage pests effectively while minimizing risks to human health and the environment.</p>',
    imageUrl: IMG_PALM_KERNELS,
  },
  {
    id: 'post-2',
    title: 'Catfish Farming in Port Harcourt: A Beginner\'s Guide',
    author: 'Bayo Adekunle',
    date: 'June 28, 2024',
    excerpt: 'Thinking of starting a catfish farm? The Niger Delta is the perfect environment. Our guide walks you through the essentials, from pond construction to feeding schedules.',
    content: '<p>Thinking of starting a catfish farm? The Niger Delta is the perfect environment. Our guide walks you through the essentials, from pond construction to feeding schedules.</p><p>The first decision you will make is the type of pond. Concrete ponds are durable and easy to manage, while earthen ponds are more natural but require more space and careful water management. Your choice will depend on your budget and land availability.</p><p>Feeding is the most critical aspect of catfish farming, as it accounts for the majority of your operational costs. We recommend high-quality floating feeds that provide the necessary protein for rapid growth. A consistent feeding schedule is essential for achieving uniform size and market readiness.</p>',
    imageUrl: IMG_CONSULTATION,
  },
    {
    id: 'post-3',
    title: 'From Farm to Table: The Rise of E-commerce in Nigerian Agriculture',
    author: 'Chiamaka Nwosu',
    date: 'May 10, 2024',
    excerpt: 'The digital revolution is transforming how we buy and sell produce. Learn how Eskada is leveraging technology to connect local farmers with a global market.',
    content: '<p>The digital revolution is transforming how we buy and sell produce. Learn how Eskada is leveraging technology to connect local farmers with a global market.</p><p>E-commerce platforms provide unprecedented access to customers, breaking down geographical barriers. For farmers, this means better prices and reduced reliance on middlemen. For consumers, it means access to fresher produce with clear provenance.</p><p>At Eskada, we have built a robust online platform that handles everything from inventory management to secure payments and logistics. Our goal is to create a seamless experience that empowers both producers and consumers, fostering a more sustainable and profitable agricultural ecosystem in Nigeria.</p>',
    imageUrl: IMG_ECOMMERCE,
  }
];
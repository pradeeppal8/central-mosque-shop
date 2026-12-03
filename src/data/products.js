export const categories = [
  { slug: 'prayer-mats', name: 'Prayer Mats', kind: 'mat', color: '#1f5a3d' },
  { slug: 'islamic-books', name: 'Islamic Books', kind: 'book', color: '#16324f' },
  { slug: 'tasbeeh', name: 'Tasbeeh', kind: 'tasbeeh', color: '#7a4a2a' },
  { slug: 'gift-items', name: 'Gift Items', kind: 'gift', color: '#1f5a3d' },
  { slug: 'accessories', name: 'Accessories', kind: 'compass', color: '#2d2a26' },
];

const matVariants = ['#1f5a3d', '#16324f', '#5b1f2a', '#2d2a26'];
const bookVariants = ['#16324f', '#1f5a3d', '#5b1f2a', '#2d2a26'];

export const products = [
  {
    id: 1, name: 'Premium Prayer Mat', category: 'prayer-mats', kind: 'mat', color: '#1f5a3d', variants: matVariants,
    price: 999, mrp: 1499, rating: 4.8, reviews: 124, badge: 'Bestseller',
    short: 'High quality prayer mat with soft velvet fabric. Perfect for home and travel.',
    description: 'Experience comfort and peace with our premium prayer mat, crafted with soft velvet and a beautiful mihrab design woven in antique gold thread.',
    features: ['Soft velvet surface, 10mm cushioned base', 'Anti-slip backing', 'Size: 120 × 70 cm', 'Machine washable on gentle cycle'],
  },
  {
    id: 2, name: 'Travel Prayer Mat', category: 'prayer-mats', kind: 'mat', color: '#2d3b33', variants: ['#2d3b33', '#1f5a3d', '#16324f', '#5b1f2a'],
    price: 599, mrp: 799, rating: 4.6, reviews: 86,
    short: 'Lightweight foldable mat with pocket pouch and built-in compass.',
    description: 'Folds down to the size of a book. Ideal for office, airport and travel, with a matching pouch and a mini Qibla compass.',
    features: ['Folds to 20 × 15 cm', 'Water-resistant fabric', 'Includes carry pouch', 'Weight: 280 g'],
  },
  {
    id: 3, name: 'Luxury Prayer Mat', category: 'prayer-mats', kind: 'mat', color: '#1a1f2e', variants: ['#1a1f2e', '#5b1f2a', '#1f5a3d', '#2d2a26'],
    price: 1499, mrp: 2199, rating: 4.9, reviews: 58, badge: 'Premium',
    short: 'Hand-finished Turkish style mat with thick memory-foam padding.',
    description: 'Our finest mat — dense memory foam, hand-finished borders and a Turkish inspired medallion design for unmatched comfort during long prayers.',
    features: ['15mm memory foam', 'Hand-finished tassels', 'Size: 125 × 75 cm', 'Gift box packaging'],
  },
  {
    id: 4, name: 'Kids Prayer Mat', category: 'prayer-mats', kind: 'mat', color: '#2f5fa8', variants: ['#2f5fa8', '#3f8a5c', '#a8476b', '#c78a2a'],
    price: 669, mrp: 899, rating: 4.7, reviews: 41,
    short: 'Colourful, child-sized mat to build a love for salah.',
    description: 'A bright, soft and child-sized prayer mat that helps little ones build a habit of prayer. Friendly patterns and non-slip base.',
    features: ['Size: 90 × 55 cm', 'Hypoallergenic fabric', 'Non-slip base', 'Ages 3–10'],
  },
  {
    id: 5, name: 'Quran with English Translation', category: 'islamic-books', kind: 'book', color: '#16324f', variants: bookVariants,
    price: 499, mrp: 699, rating: 4.9, reviews: 212, badge: 'Bestseller',
    short: 'Arabic text with clear English translation, hardbound edition.',
    description: 'Beautifully printed Arabic text with a clear, modern English translation side-by-side. Hardbound with gold-foil cover.',
    features: ['Hardbound, gold-foil cover', '620 pages', 'Arabic + English side-by-side', 'Ribbon bookmark'],
  },
  {
    id: 6, name: 'Hisnul Muslim (Pocket)', category: 'islamic-books', kind: 'book', color: '#1f5a3d', variants: bookVariants,
    price: 249, mrp: 299, rating: 4.8, reviews: 97,
    short: 'Daily duas and adhkar in a pocket-sized edition.',
    description: 'The Fortress of the Muslim — authentic supplications from the Quran and Sunnah, pocket-sized for everyday carry.',
    features: ['Pocket size', 'Arabic, transliteration & English', '240 pages', 'Flexi cover'],
  },
  {
    id: 7, name: 'Stories of the Prophets', category: 'islamic-books', kind: 'book', color: '#5b1f2a', variants: bookVariants,
    price: 549, mrp: 649, rating: 4.7, reviews: 64,
    short: 'Timeless stories for the whole family.',
    description: 'A classic collection of the stories of the Prophets, written in simple language that the whole family can enjoy together.',
    features: ['Hardbound', '480 pages', 'Family friendly', 'Illustrated chapter heads'],
  },
  {
    id: 8, name: 'Crystal Tasbeeh 99 Beads', category: 'tasbeeh', kind: 'tasbeeh', color: '#8fb0c8', variants: ['#8fb0c8', '#b7a771', '#6c8f7b', '#9a6fa8'],
    price: 349, mrp: 499, rating: 4.6, reviews: 73,
    short: 'Faceted crystal beads with gold separators.',
    description: 'Elegant faceted crystal beads with gold-tone separators and a silk tassel. Comes in a velvet pouch.',
    features: ['99 beads', 'Crystal glass', 'Silk tassel', 'Velvet pouch'],
  },
  {
    id: 9, name: 'Wooden Tasbeeh 33 Beads', category: 'tasbeeh', kind: 'tasbeeh', color: '#7a4a2a', variants: ['#7a4a2a', '#4e2f1c', '#a0703f', '#2d2a26'],
    price: 199, mrp: 249, rating: 4.5, reviews: 120,
    short: 'Natural sandalwood beads with a gentle fragrance.',
    description: 'Hand-polished sandalwood beads that carry a gentle natural fragrance. Perfect for daily dhikr.',
    features: ['33 beads', 'Natural sandalwood', 'Hand polished', 'Lightweight'],
  },
  {
    id: 10, name: 'Ramadan Gift Box', category: 'gift-items', kind: 'gift', color: '#1f5a3d', variants: ['#1f5a3d', '#16324f', '#5b1f2a', '#2d2a26'],
    price: 1299, mrp: 1799, rating: 4.8, reviews: 35, badge: 'Gift',
    short: 'Prayer mat, tasbeeh, attar and dates in a keepsake box.',
    description: 'A thoughtful gift set with a travel prayer mat, wooden tasbeeh, mini attar and premium Ajwa dates in a keepsake box.',
    features: ['4-piece set', 'Keepsake box', 'Greeting card included', 'Gift wrap ready'],
  },
  {
    id: 11, name: 'Attar Gift Set', category: 'gift-items', kind: 'attar', color: '#5b1f2a', variants: ['#5b1f2a', '#1f5a3d', '#16324f', '#b7a771'],
    price: 899, mrp: 1199, rating: 4.7, reviews: 49,
    short: 'Three alcohol-free attars in crystal bottles.',
    description: 'Three long-lasting, alcohol-free attars — Oud, Musk and Rose — in crystal bottles with gold caps.',
    features: ['3 × 6 ml', 'Alcohol-free', 'Long lasting', 'Crystal bottles'],
  },
  {
    id: 12, name: 'Qibla Compass', category: 'accessories', kind: 'compass', color: '#2d2a26', variants: ['#2d2a26', '#1f5a3d', '#16324f', '#5b1f2a'],
    price: 399, mrp: 499, rating: 4.4, reviews: 28,
    short: 'Precise brass-finish compass to find the Qibla anywhere.',
    description: 'A precise compass with a brass finish and a printed city table to find the Qibla direction anywhere in the world.',
    features: ['Brass finish', 'City direction table', 'Liquid-damped needle', 'Pocket size'],
  },
  {
    id: 13, name: 'Embroidered Prayer Cap', category: 'accessories', kind: 'cap', color: '#efe8d8', variants: ['#efe8d8', '#2d2a26', '#1f5a3d', '#16324f'],
    price: 149, mrp: 199, rating: 4.5, reviews: 66,
    short: 'Breathable cotton kufi with gold embroidery.',
    description: 'Breathable cotton kufi with fine gold-thread embroidery. Comfortable for all-day wear.',
    features: ['100% cotton', 'Gold embroidery', 'One size fits most', 'Hand wash'],
  },
];

export const priceRanges = [
  { id: 'r1', label: '₹0 - ₹500', min: 0, max: 500 },
  { id: 'r2', label: '₹501 - ₹1,000', min: 501, max: 1000 },
  { id: 'r3', label: '₹1,001 - ₹2,000', min: 1001, max: 2000 },
  { id: 'r4', label: '₹2,001+', min: 2001, max: Infinity },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p]));

export const user = {
  name: 'Pradeep Pal',
  email: 'pradeep@gmail.com',
  phone: '+44 20 1234 5678',
  memberSince: 'March 2025',
};

export const defaultAddresses = [
  { name: 'Pradeep Pal', line: '123 Mosque Street', city: 'London, UK', phone: '+44 20 1234 5678' },
];

export const seedOrders = [
  { id: 'CM10025', date: '2026-11-20', status: 'Pending', items: [{ id: 10, qty: 1 }] },
  { id: 'CM10024', date: '2026-10-26', status: 'Delivered', items: [{ id: 1, qty: 1 }, { id: 5, qty: 1 }] },
  { id: 'CM10023', date: '2026-10-20', status: 'Shipped', items: [{ id: 2, qty: 1 }, { id: 6, qty: 1 }] },
  { id: 'CM10022', date: '2026-10-05', status: 'Delivered', items: [{ id: 9, qty: 2 }, { id: 13, qty: 1 }] },
];

export const sampleReviews = [
  { name: 'Aisha K.', rating: 5, date: '12 Nov 2026', text: 'Beautiful quality, the gold detailing looks even better in person. Packaging was lovely too.' },
  { name: 'Yusuf M.', rating: 5, date: '02 Nov 2026', text: 'Soft and thick, my knees thank me. Happy that the purchase supports the masjid.' },
  { name: 'Fatima R.', rating: 4, date: '18 Oct 2026', text: 'Great product and fast delivery. Colour is slightly darker than the photo.' },
];

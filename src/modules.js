// Customer-facing pages the admin can switch on and off (Settings → Module Access).
// Keys must match MODULES in server/index.js.
export const MODULES = [
  { key: 'splash', label: 'Welcome Screen', path: '/', icon: 'moon', desc: 'Intro screen. When off, visitors go straight to Home.' },
  { key: 'home', label: 'Home', path: '/', icon: 'home', desc: 'Landing page with collections and featured products.' },
  { key: 'shop', label: 'Shop', path: '/shop', icon: 'grid', desc: 'Product listing, categories and search.' },
  { key: 'product', label: 'Product Details', path: '/product/:id', icon: 'box', desc: 'Single product page with related items.' },
  { key: 'cart', label: 'Cart', path: '/cart', icon: 'cart', desc: 'Shopping cart and the cart icon in the header.' },
  { key: 'checkout', label: 'Checkout', path: '/checkout', icon: 'card', desc: 'Placing orders. When off, the server refuses new orders.' },
  { key: 'orders', label: 'My Orders', path: '/orders', icon: 'truck', desc: "Customer's order history and tracking." },
  { key: 'account', label: 'My Account', path: '/account', icon: 'user', desc: 'Profile, addresses and wishlist.' },
  { key: 'about', label: 'About & Contact', path: '/about', icon: 'mail', desc: 'Our story and the contact form.' },
];

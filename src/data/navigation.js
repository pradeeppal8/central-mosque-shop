// Main menu. Edit labels/links here.
// - `module`: hide the entry while the admin has that module switched off.
// - `badge`: small tag shown next to the label (e.g. 'New').
// - `children`: dropdown items; a child with its own `children` opens a side sub-menu.
// - Links made with page('slug') go to /page/slug, a "coming soon" page, until real pages exist.

const page = (slug) => `/page/${slug}`;

export const NAV = [
  {
    label: 'Home',
    to: '/',
    module: 'home',
    children: [
      { label: 'Home - Modern', to: '/', badge: 'New' },
      { label: 'Home - Video', to: '/home-video' },
      { label: 'Home - Slider', to: page('home-slider') },
      { label: 'Home - Banner', to: page('home-banner') },
      { label: 'Home - Islamic', to: page('home-islamic'), badge: 'New' },
      { label: 'Home - Centre', to: page('home-centre'), badge: 'New' },
    ],
  },
  {
    label: 'Events',
    to: '/events',
    children: [
      { label: 'Upcoming Events', to: '/events', badge: 'New' },
      { label: 'Events Grid Layout', to: '/events?q=masjid' },
      { label: 'Events Filter Layout', to: page('events-filter') },
      { label: 'Event Details', to: '/events/masjid-open-day' },
      { label: 'Hajj Program Offers', to: '/pilgrimage' },
    ],
  },
  { label: 'Pilgrimage', to: '/pilgrimage' },
  {
    label: 'Scholars',
    to: '/scholars',
    children: [
      { label: 'Islamic Scholars', to: '/scholars' },
      { label: 'Scholar Profile', to: page('scholar-profile') },
    ],
  },
  {
    label: 'Features',
    children: [
      { label: 'About Us', to: '/about', module: 'about' },
      { label: 'Online Classes', to: page('online-classes') },
      { label: 'Sehr & Iftar Times', to: '/#prayer-times', module: 'home' },
      {
        label: 'More Features...',
        children: [
          { label: 'Monthly Times', to: '/#prayer-times', module: 'home', badge: 'New' },
          { label: 'Cultural Programs', to: page('cultural-programs'), badge: 'New' },
          { label: 'Testimonials', to: page('testimonials'), badge: 'New' },
          { label: 'Travel Packages', to: page('travel-packages'), badge: 'New' },
          { label: 'FAQs', to: page('faqs'), badge: 'New' },
          { label: 'Search Results', to: '/shop', module: 'shop' },
        ],
      },
      {
        label: 'Shop',
        module: 'shop',
        children: [
          { label: 'Shop', to: '/shop', module: 'shop' },
          { label: 'Cart', to: '/cart', module: 'cart' },
          { label: 'My Orders', to: '/orders', module: 'orders' },
          { label: 'My Account', to: '/account', module: 'account' },
        ],
      },
      {
        label: 'Charity',
        children: [
          { label: 'Donate Zakat', to: '/donate' },
          { label: 'Charity Projects', to: page('charity-projects') },
        ],
      },
      {
        label: 'Services',
        children: [
          { label: 'Nikah Services', to: page('nikah-services') },
          { label: 'Funeral Services', to: page('funeral-services') },
        ],
      },
      {
        label: 'Blog Posts',
        children: [
          { label: 'Blog Grid', to: page('blog-grid') },
          { label: 'Blog Details', to: page('blog-details') },
        ],
      },
      {
        label: 'Gallery Images',
        children: [
          { label: 'Photo Gallery', to: page('photo-gallery') },
          { label: 'Video Gallery', to: page('video-gallery') },
        ],
      },
      { label: 'Islamic Teachings', to: page('islamic-teachings') },
      { label: 'Islamic Audios', to: page('islamic-audios') },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

// Finds the menu label for a /page/:slug link (used as the placeholder page title).
export function labelForPath(path, items = NAV) {
  for (const item of items) {
    if (item.to === path) return item.label;
    const found = item.children && labelForPath(path, item.children);
    if (found) return found;
  }
  return null;
}

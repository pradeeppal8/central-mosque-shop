// Fundraising campaigns (Campaigns page). Edit freely.
// - `goal` is the target amount (in MOSQUE.donation.currency).
// - `ends` is the last day of the campaign; after it the card shows "Campaign has ended".
// - `heroImage` (optional) is a wide 870 × 400 photo for the top of the details page; otherwise `image` is used.
// - `gallery` is the second photo on the details page; `needs` is the 'We Want Your Help For' list.
// - The amount raised is NOT typed in here: it is the total of real donation pledges made for the
//   campaign on the Donate page (so it starts at 0 and grows as people give).
export const CAMPAIGNS = [
  {
    slug: 'zakat-al-fitr-2027', title: 'Zakat al-Fitr 2027', image: '/images/campaign-donation-boxes.png',
    organiser: 'Zakat Committee', goal: 20000, ends: '2027-03-10',
    text: 'Help every family in our community celebrate Eid by paying your Zakat al-Fitr through the masjid.',
    gallery: '/images/event-eid-fitr.png',
    needs: [
      'Rice, flour and lentils for a family’s Eid meal',
      'Dates, milk and fresh fruit',
      'Eid clothes for children',
      'Gift vouchers for families in need',
      'Delivery to elderly and housebound members',
    ],
  },
  {
    slug: 'ramadan-food-packs', title: 'Ramadan Food Packs', image: '/images/campaign-free-food.png',
    organiser: 'Food Bank Team', goal: 15000, ends: '2027-03-09',
    text: 'Food packs with rice, dates, oil and essentials for local families throughout the blessed month.',
    gallery: '/images/campaign-donation-boxes.png',
    needs: [
      'A bag of rice, flour and lentils for one family',
      'Dates and water for iftar',
      'Cooking oil, sugar and tea',
      'Tinned food and vegetables',
      'Delivery to families who cannot travel',
    ],
  },
  {
    slug: 'childrens-quran-classes', title: 'Children’s Qur’an Classes', image: '/images/campaign-education.png',
    heroImage: '/images/campaign-education-wide.png',
    organiser: 'Madrasah Team', goal: 8000, ends: '2027-07-31',
    text: 'Books, teachers and classrooms so every child can learn to read and love the Qur’an.',
    gallery: '/images/event-new-year.png',
    needs: [
      'Qur’ans and reading books for each child',
      'Teacher costs for weekend classes',
      'Classroom tables, chairs and whiteboards',
      'Heating and lighting for the classrooms',
      'Prizes for children who complete their reading',
    ],
  },
  {
    slug: 'masjid-roof-repair', title: 'Masjid Roof Repair', image: '/images/trust-mosque.png',
    heroImage: '/images/campaign-quran-reading-wide.png',
    organiser: 'Masjid Committee', goal: 50000, ends: '2027-06-30',
    text: 'Repairs to the main prayer hall roof before next winter, keeping our masjid safe and dry.',
    gallery: '/images/event-eid-fitr.png',
    needs: [
      'Survey and safety checks of the roof',
      'New waterproof roofing for the prayer hall',
      'Repairs to gutters and drainage',
      'Scaffolding and safety equipment',
      'Repainting the ceiling after the work',
    ],
  },
  {
    slug: 'hajj-support-elderly', title: 'Hajj Support for Elders', image: '/images/event-hajj.png',
    heroImage: '/images/campaign-hajj-wide.png',
    organiser: 'Hajj Team', goal: 12000, ends: '2027-04-30',
    text: 'Help elderly members of our community who have saved for years to complete their Hajj.',
    gallery: '/images/hajj-package.png',
    needs: [
      'Help with Hajj package costs for elders',
      'Wheelchairs and mobility support',
      'Medical check-ups before travel',
      'Guidance sessions on the rites of Hajj',
      'A volunteer companion for each group',
    ],
  },
  {
    slug: 'eid-gifts-orphans', title: 'Eid Gifts for Orphans', image: '/images/campaign-children.png',
    organiser: 'Youth Team', goal: 5000, ends: '2027-03-08',
    text: 'Clothes, toys and Eidi for orphaned children, so no child is left out on the day of Eid.',
    gallery: '/images/campaign-education.png',
    needs: [
      'New Eid clothes for each child',
      'Toys, books and games',
      'Eidi gift money',
      'A community Eid party',
      'Transport for children to join the celebration',
    ],
  },
  {
    slug: 'winter-coats', title: 'Winter Coats for Families', image: '/images/campaign-shelter.png',
    organiser: 'Sisters’ Committee', goal: 6000, ends: '2026-11-30',
    text: 'Warm coats, hats and blankets for families facing a cold winter.',
    gallery: '/images/campaign-children.png',
    needs: [
      'Warm winter coats in all sizes',
      'Hats, scarves and gloves',
      'Blankets and sleeping bags',
      'Thermal socks and underwear',
      'Delivery to families and shelters',
    ],
  },
  {
    slug: 'community-kitchen', title: 'Community Kitchen', image: '/images/campaign-hunger.png',
    organiser: 'Food Bank Team', goal: 10000, ends: '2026-10-31',
    text: 'Hot meals served every Friday for anyone in need, from the masjid kitchen.',
    gallery: '/images/campaign-free-food.png',
    needs: [
      'Ingredients for weekly hot meals',
      'Cooking gas and kitchen equipment',
      'Take-away boxes for families',
      'Hygiene and cleaning supplies',
      'Volunteer training and aprons',
    ],
  },
];

// Shared location / tags shown on every campaign details page.
export const CAMPAIGN_LOCATION = 'London, UK';
export const CAMPAIGN_TAGS = ['Campaigns', 'Donation', 'Help'];

export const campaignBySlug = (slug) => CAMPAIGNS.find((c) => c.slug === slug);

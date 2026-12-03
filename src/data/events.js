// ---- Events (edit here) ----------------------------------------------------------
// Used by the home-page slider, the Events page and each event's details page (/events/<slug>).
// Dates for Islamic events depend on the moon sighting — adjust them when confirmed.
// - `start`: date/time the countdown counts down to.
// - `price`: booking price per space (0 = free). No payment is taken online; bookings are recorded.
// - `speakers`: PLACEHOLDERS — replace with your real speakers (and only use photos with permission).
// - `mapQuery` (optional): where the map points; defaults to the masjid address.
const DEFAULT_POINTS = [
  'Doors open 30 minutes before the start time.',
  'Separate seating and facilities for brothers and sisters.',
  'Light refreshments are served after the programme.',
  'Children are welcome — please keep them with you at all times.',
];

const SPEAKERS = {
  imam: { name: 'Masjid Imam', role: 'Islamic Scholar', photo: '/images/review-avatar-1.png' },
  guest: { name: 'Guest Speaker', role: 'Visiting Scholar', photo: '/images/review-avatar-2.png' },
  sisters: { name: 'Sisters’ Coordinator', role: 'Volunteer', photo: '/images/community-3.png' },
  host: { name: 'Event Host', role: 'Masjid Committee', photo: '/images/community-1.png' },
};

export const EVENTS = [
  {
    slug: 'sisters-study-circle', title: 'Sisters’ Study Circle',
    dates: 'Every Saturday from Jan 9, 2027', start: '2027-01-09T11:00:00', time: '11:00 am – 12:30 pm',
    location: 'Sisters’ Hall, Central Mosque', price: 0,
    text: 'A weekly circle for sisters to read, reflect and learn together, with tea afterwards.',
    about: [
      'Our weekly study circle is a warm, welcoming space for sisters of all ages and backgrounds. Each week we read a short passage from the Qur’an or a hadith and reflect on how it applies to daily life.',
      'No previous knowledge is needed — just bring yourself and your questions. Tea and light refreshments are served after every session.',
    ],
    points: DEFAULT_POINTS,
    speakers: [SPEAKERS.sisters, SPEAKERS.guest],
    image: '/images/event-study-circle.png',
  },
  {
    slug: 'masjid-open-day', title: 'Masjid Open Day',
    dates: 'Jan 23, 2027', start: '2027-01-23T10:00:00', time: '10:00 am – 4:00 pm',
    location: 'Central Mosque, London', price: 0,
    text: 'Neighbours, friends and colleagues are welcome to visit the masjid, meet the community and ask questions.',
    about: [
      'Have you ever wondered what happens inside a masjid? Our Open Day is a chance for neighbours, schools and colleagues to visit, see a prayer, and ask any question they like.',
      'Volunteers will give guided tours throughout the day, with displays on Islamic art, calligraphy and the history of our community.',
    ],
    points: DEFAULT_POINTS,
    speakers: [SPEAKERS.imam, SPEAKERS.host, SPEAKERS.sisters],
    image: '/images/event-open-day.png',
  },
  {
    slug: 'ramadan-2027', title: 'Ramadan 2027',
    dates: 'Feb 8, 2027 – Mar 9, 2027', start: '2027-02-08T00:00:00', time: 'Taraweeh nightly after Isha',
    location: 'Main Prayer Hall, Central Mosque', price: 0,
    text: 'A month of fasting, prayer and reflection. Join us for nightly Taraweeh and community iftars.',
    about: [
      'Join us throughout the blessed month for nightly Taraweeh prayers, daily reminders and community iftars every weekend.',
      'Iftar is open to everyone — please book your spaces so our volunteers can prepare enough food.',
    ],
    points: DEFAULT_POINTS,
    speakers: [SPEAKERS.imam, SPEAKERS.guest],
    image: '/images/event-ramadan.png',
  },
  {
    slug: 'eid-ul-fitr-2027', title: 'Eid ul Fitr 2027',
    dates: 'Mar 10, 2027', start: '2027-03-10T07:30:00', time: '7:30 am & 9:00 am prayers',
    location: 'Central Mosque, London', price: 0,
    text: 'Celebrate the end of Ramadan with Eid prayer at the masjid, followed by breakfast for all families.',
    about: [
      'Celebrate Eid with the whole community. There will be two Eid prayers to make space for everyone, followed by a family breakfast in the hall.',
      'Please pay your Zakat al-Fitr before the Eid prayer — you can do this online from our Donate page.',
    ],
    points: DEFAULT_POINTS,
    speakers: [SPEAKERS.imam, SPEAKERS.host],
    image: '/images/event-eid-fitr.png',
  },
  {
    slug: 'performing-hajj', title: 'Performing Hajj',
    dates: 'May 14, 2027 – May 19, 2027', start: '2027-05-14T00:00:00', time: 'Pre-Hajj seminar: 6:00 pm',
    location: 'Conference Room, Central Mosque', price: 0,
    text: 'The Hajj is a pilgrimage to Mecca, Saudi Arabia that is a fundamental part of Islam.',
    about: [
      'A practical seminar for everyone travelling for Hajj this year, covering the rites of Hajj step by step, what to pack and how to look after your health.',
      'Pilgrims travelling with our group will also meet their group leaders and receive their travel pack.',
    ],
    points: DEFAULT_POINTS,
    speakers: [SPEAKERS.imam, SPEAKERS.guest, SPEAKERS.host],
    image: '/images/event-hajj.png',
  },
  {
    slug: 'eid-al-adha-2027', title: 'Eid-al-Adha',
    dates: 'May 16, 2027', start: '2027-05-16T07:30:00', time: '7:30 am & 9:00 am prayers',
    location: 'Central Mosque, London', price: 0,
    text: 'Eid prayer, Qurbani arrangements and food parcels shared with families in need.',
    about: [
      'Join us for Eid-al-Adha prayers and celebrations. Qurbani can be arranged through the masjid, and meat will be shared with families in need.',
      'Volunteers are always welcome to help pack and deliver food parcels after the prayer.',
    ],
    points: DEFAULT_POINTS,
    speakers: [SPEAKERS.imam, SPEAKERS.host],
    image: '/images/event-eid-adha.png',
  },
  {
    slug: 'islamic-new-year-1449', title: 'Islamic New Year',
    dates: 'Jun 6, 2027', start: '2027-06-06T19:00:00', time: '7:00 pm – 9:00 pm',
    location: 'Main Prayer Hall, Central Mosque', price: 0,
    text: 'Welcome 1449 AH with Qur’an recitation, a special evening talk and du‘a for the year ahead.',
    about: [
      'Welcome the new Hijri year 1449 AH with an evening of Qur’an recitation, a talk on the lessons of the Hijrah, and du‘a for the year ahead.',
      'Dinner will be served after Isha. Please book so we can plan for numbers.',
    ],
    points: DEFAULT_POINTS,
    speakers: [SPEAKERS.guest, SPEAKERS.imam],
    image: '/images/event-new-year.png',
  },
].map((e) => ({ ...e, to: `/events/${e.slug}` }));

export const eventBySlug = (slug) => EVENTS.find((e) => e.slug === slug);

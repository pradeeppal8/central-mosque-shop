// Masjid info shown in the top bar and home hero. Edit these values to update the site.

export const MOSQUE = {
  phone: '+44 20 1234 5678',
  email: 'info@centralmosque.org',
  address: ['123 Mosque Street', 'London', 'United Kingdom'],
  // Contact page — second email/phone and opening hours (placeholders, replace with real ones).
  email2: 'support@centralmosque.org',
  phone2: '+44 20 1234 5679',
  officeHours: ['Mon – Fri: 9:00 am – 6:00 pm', 'Sat – Sun: 10:00 am – 4:00 pm'],
  // Text the Google map searches for. Use your full postal address for an exact pin.
  mapQuery: '123 Mosque Street, London, UK',
  // Footer "Join in" icons — replace the URLs with your real pages.
  footerSocial: [
    { name: 'facebook', label: 'Facebook', url: 'https://facebook.com' },
    { name: 'xLogo', label: 'X (Twitter)', url: 'https://x.com' },
    { name: 'instagram', label: 'Instagram', url: 'https://instagram.com', stroke: true },
    { name: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'tiktok', label: 'TikTok', url: 'https://tiktok.com' },
  ],
  // Expected start of Ramadan 1448 AH — adjust after the moon-sighting announcement.
  ramadanStart: '2027-02-08T00:00:00',
  ramadanYear: 2027,
  // Drop the PDFs into /public/downloads/ with these names (or change the paths).
  calendarUrl: '/downloads/ramadan-calendar-2027.pdf',
  timetableUrl: '/downloads/monthly-salah-timetable.pdf',
  // Donation card in the home hero.
  donation: {
    title: 'Zakat & Sadqaat',
    text: 'Before the Eid ul Fitr prayer, every self-supporting Muslim',
    cause: 'Zakat al-Fitr for one person, paid before the Eid prayer.',
    currency: '$',
    amounts: [10, 20, 50],
    defaultAmount: 10,
    // White card under the donation box.
    wordmark: 'Zelle',
    payTo: 'info@centralmosque.org',
    badge: 'PayPal',
  },
  recitation: {
    title: 'Surah Yaseen',
    subtitle: 'Live from the main hall',
    src: '/audio/surah-yaseen.mp3',
  },
  social: [
    { name: 'xLogo', label: 'X (Twitter)', url: 'https://x.com' },
    { name: 'facebook', label: 'Facebook', url: 'https://facebook.com' },
    { name: 'youtubeFill', label: 'YouTube', url: 'https://youtube.com' },
  ],
};

// 24-hour "HH:MM" strings. `begins` = start time, `jamaat` = congregation time.
export const PRAYERS = [
  { name: 'Fajr', begins: '06:05', jamaat: '06:45', icon: 'sunrise' },
  { name: 'Zuhr', begins: '11:55', jamaat: '12:45', icon: 'sun' },
  { name: 'Asr', begins: '13:35', jamaat: '14:15', icon: 'cloudSun' },
  { name: 'Maghrib', begins: '15:52', jamaat: '15:57', icon: 'sunset' },
  { name: 'Isha', begins: '17:40', jamaat: '19:30', icon: 'moon' },
];

export const JUMUAH = [
  { name: "1st Jumu'ah", begins: '12:15', jamaat: '12:30' },
  { name: "2nd Jumu'ah", begins: '13:15', jamaat: '13:30' },
];

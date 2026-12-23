/* ==========================================================================
   REMYND — single source of truth for all copy, prices and contact.
   Edit here to change anything that appears on the site.
   ========================================================================== */

export const OWNER_NAME = 'Prateek Pati'; // SITE CHANGE: real owner name
export const CONTACT_EMAIL = 'prateekgwip988@gmail.com'; // SITE CHANGE: real owner email
export const WHATSAPP_LINK = 'https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20a%20REMYND%20demo%20for%20my%20gym.'; // placeholder constant with prefilled demo message

export const site = {
  name: 'REMYND',
  tagline: 'Automatic WhatsApp renewal reminders for gyms',

  // ---------- Hero ----------
  hero: {
    headlineLine1: 'Never lose a',
    headlineLine2: 'renewing member.',
    subtitle:
      'Automatic WhatsApp renewal reminders for gyms.\nMembers scan once. You see everyone in one place.',
    primaryCtaLabel: 'Get a live demo',
    primaryCtaHref: WHATSAPP_LINK,
    secondaryCtaLabel: 'How it works',
    secondaryCtaHref: '#how-it-works',
  },

  // ---------- Nav ----------
  nav: [
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Owner app', href: '#owner-app' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],
  navButtonLabel: 'WhatsApp us',
  navButtonHref: WHATSAPP_LINK,

  // ---------- Hero ring cards ----------
  ringCards: [
    { label: 'Scan', caption: 'Sign up via QR code' },
    { label: 'Saved', caption: 'Plans in your sheet' },
    { label: 'Remind', caption: 'WhatsApp nudge at expiry' },
    { label: 'Renew', caption: 'Renew plan' },
    { label: 'Track', caption: 'Expiring soon' },
    { label: 'Paid', caption: 'Mark paid' },
  ],

  // ---------- Hero floating cards ----------
  floatingCards: [
    { label: 'Scan & join', caption: 'Members scan a QR card to sign up.' },
    { label: 'Auto reminders', caption: 'A WhatsApp nudge before each plan expires.' },
  ],

  // ---------- Corner texts ----------
  trustCorner: 'Made for independent gyms.',
  calmCorner: 'Less chasing.\nMore renewals.',

  // ---------- How it works ----------
  howItWorks: [
    { label: 'Scan the QR', body: 'Members scan a QR card and fill a short Google Form.' },
    { label: 'Saved in your Google Sheet', body: 'Responses flow into the gym’s own Google Sheet automatically.' },
    { label: 'WhatsApp reminder before expiry', body: 'A daily n8n workflow sends a reminder before each plan expires.' },
    { label: 'You see everyone on your phone', body: 'The owner app lists every member with search, filters and a mark-paid button.' },
  ],

  // ---------- Owner app ----------
  ownerApp: {
    title: 'The owner app',
    subtitle: 'Phone view — fictional members, real filters',
    tabs: ['Expiring in 7 days', 'Expired', 'Fee pending'],
    members: [
      { name: 'Ravi Shetty', status: 'Expiring in 5 days', paid: true, phone: '91XXXXXXXXXX' },
      { name: 'Anita Desai', status: 'Expired 2 days ago', paid: false, phone: '91XXXXXXXXXX' },
      { name: 'Kiran Rao', status: 'Expiring in 6 days', paid: true, phone: '91XXXXXXXXXX' },
      { name: 'Sunita Mohanty', status: 'Expired', paid: false, phone: '91XXXXXXXXXX' },
      { name: 'Manoj Patnaik', status: 'Active — 3 months', paid: true, phone: '91XXXXXXXXXX' },
    ],
  },

  // ---------- Pricing ----------
  pricing: {
    metaNote:
      "Meta's WhatsApp message charges are extra — about Rs 0.12 to Rs 0.86 per reminder plus GST depending on message type, paid by the gym directly to Meta. Check Meta's current India rate before launch.",
    packs: [
      {
        name: 'Standard',
        setup: 'Rs 4,999',
        monthly: 'Rs 799 per month',
        locations: 'One location',
        includes: [
          'Signup form and QR',
          'WhatsApp reminders',
          'Owner app',
          'Staff training',
          'Monthly support',
        ],
      },
      {
        name: 'Custom',
        setup: 'from Rs 15,000',
        monthly: 'from Rs 1,500 per month',
        locations: 'Multiple branches',
        includes: [
          'Online fee payments',
          'Reports',
          'Custom-built around your gym',
          'Multiple branches',
          'Priority support',
        ],
      },
    ],
  },

  // ---------- Reviews ----------
  reviews: [
    { name: 'Sample gym owner', place: 'Bhubaneswar', text: 'Members scan in seconds and the reminders arrive right on time.', isSample: true },
    { name: 'Sample owner', place: 'Cuttack', text: 'It is simple to see who is expiring and mark who has paid.', isSample: true },
    { name: 'Sample manager', place: 'Puri', text: 'The QR form saved us hours of chasing renewals by hand.', isSample: true },
  ],

  // ---------- FAQ ----------
  faqs: [
    {
      question: 'Why a monthly fee?',
      answer: 'Covers server costs, WhatsApp message templates, platform updates and support.',
    },
    {
      question: 'How does the gym pay Meta?',
      answer: 'WhatsApp messages are billed on the gym’s own WhatsApp Business account — Meta charges the gym directly.',
    },
    {
      question: 'Who owns the data?',
      answer: 'The gym — member details live in the gym’s own Google Sheet, not with us.',
    },
    {
      question: 'Can I cancel?',
      answer: 'Yes — you keep your data and your Google Sheet.',
    },
  ],

  // ---------- Contact ----------
  contact: {
    name: OWNER_NAME,
    email: CONTACT_EMAIL,
    whatsapp: WHATSAPP_LINK,
  },
};

/* Build-time warning: placeholder reviews must be swapped out before launch. */
if (site.reviews.some((review) => review.isSample)) {
  console.warn(
    '[REMYND] Sample reviews detected — replace src/data/reviews.ts with real reviews before launch.'
  );
}

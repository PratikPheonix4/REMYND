/* ==========================================================================
   gym-portfolio — single source of truth for all copy, prices and contact.
   Edit here to change anything that appears on the site.
   ========================================================================== */

export const WHATSAPP_LINK = 'https://wa.me/91XXXXXXXXXX'; // placeholder constant

export const site = {
  name: 'GymRenewal',
  tagline: 'Automatic WhatsApp renewal reminders for gyms',

  // ---------- Hero ----------
  hero: {
    headline: 'Never lose a renewing member',
    subline: 'Automatic WhatsApp renewal reminders for gyms.',
  },

  // ---------- How it works ----------
  howItWorks: [
    {
      step: 'Scan',
      title: 'Members scan a QR card',
      body: 'Each member scans a QR code and fills a short Google Form.',
    },
    {
      step: 'Saved',
      title: 'Details land in your sheet',
      body: 'Responses flow into the gym’s own Google Sheet automatically.',
    },
    {
      step: 'Reminded',
      title: 'WhatsApp nudge before expiry',
      body: 'A daily n8n workflow sends a reminder before a plan expires.',
    },
    {
      step: 'Tracked',
      title: 'See who is expiring',
      body: 'The owner app lists every member with search, filters and a mark-paid button.',
    },
  ],

  // ---------- Owner app mockup ----------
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
      "Meta's WhatsApp message charges are extra — about Rs 0.12 to Rs 0.86 per reminder plus GST, paid by the gym directly to Meta.",
    packs: [
      {
        name: 'Standard',
        setup: 'Rs 4,999',
        monthly: 'Rs 799 per month',
        locations: 'One location',
        includes: [
          'Google Form + QR code',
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

  // ---------- Contact ----------
  contact: {
    name: '[Your name]',
    email: '[Your name]@example.com',
    whatsapp: WHATSAPP_LINK,
  },
};

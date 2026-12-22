/* ==========================================================================
   gym-portfolio — sample reviews (placeholders).
   Replace with real reviews before launch. Every entry carries isSample: true
   so it can be detected and swapped out.
   ========================================================================== */

export type Review = {
  name: string;
  place: string;
  text: string;
  isSample: boolean;
};

export const reviews: Review[] = [
  {
    name: 'Sample gym owner',
    place: 'Bhubaneswar',
    text: 'Members scan in seconds and the reminders arrive right on time.',
    isSample: true,
  },
  {
    name: 'Sample owner',
    place: 'Cuttack',
    text: 'It is simple to see who is expiring and mark who has paid.',
    isSample: true,
  },
  {
    name: 'Sample manager',
    place: 'Puri',
    text: 'The QR form saved us hours of chasing renewals by hand.',
    isSample: true,
  },
];

/* Build-time / load-time warning: placeholder reviews must be swapped out. */
if (reviews.some((review) => review.isSample)) {
  console.warn(
    '[gym-portfolio] Sample reviews detected — replace src/data/reviews.ts with real reviews before launch.'
  );
}

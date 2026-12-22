import { reviews } from "../data/reviews";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="section-head">
          <div className="sample-banner">
            Sample feedback, placeholder — replace before launch
          </div>
          <span className="section-eyebrow">What gym owners say</span>
          <h2 id="reviews-heading">Hear from owners who use it</h2>
        </div>
        <div>
          {reviews.map((review) => (
            <div key={review.place} className="review-card">
              <div className="review-head">
                <div>
                  <div className="review-name">{review.name}</div>
                  <div className="review-place">{review.place}</div>
                </div>
              </div>
              <p>{review.text}</p>
              <span className="review-sample">Sample feedback, placeholder</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

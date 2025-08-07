import React from 'react';
import '../style/Review.css';

const Review = () => {
  return (
    <section className="reviews">
      <h2>Client Reviews</h2>
      <div className="review-card">
        <p>"Fantastic work, timely delivery, and very cooperative."</p>
        <span>- Happy Client</span>
      </div>
    </section>
  );
};

export default Review;

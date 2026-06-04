import React from 'react';
import './Reviews.css';
import { Star, Quote } from 'lucide-react';

const reviewsData = [
  {
    id: 1,
    text: "Great selection of brands and helpful staff. Definitely worth a visit!",
    author: "Google Reviewer",
    rating: 5
  },
  {
    id: 2,
    text: "Interior design that captivates customers at first sight. Premium-quality dresses at a price that reflects their true worth. Highly professional and courteous service...",
    author: "Google Reviewer",
    rating: 5
  },
  {
    id: 3,
    text: "...quality of their products is top-notch, and while the prices are fair, the value you get is definitely worth it. Highly recommend this store for all your fashion needs.",
    author: "Google Reviewer",
    rating: 4.5
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="section reviews-section">
      <div className="container">
        <h2 className="section-title animate-on-scroll">Customer <span>Reviews</span></h2>
        
        <div className="google-rating animate-on-scroll">
          <div className="rating-score">4.7</div>
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="star-icon filled" />
            ))}
          </div>
          <p>Based on 62 Google Reviews</p>
        </div>

        <div className="reviews-grid">
          {reviewsData.map((review, index) => (
            <div 
              key={review.id} 
              className={`review-card glass animate-on-scroll delay-${(index + 1) * 100}`}
            >
              <Quote className="quote-icon" />
              <p className="review-text">"{review.text}"</p>
              <div className="review-footer">
                <div className="review-author">{review.author}</div>
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={`star-icon ${i < Math.floor(review.rating) ? 'filled' : 'half'}`} 
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

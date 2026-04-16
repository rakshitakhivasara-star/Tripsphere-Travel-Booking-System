import './DestinationCard.css';

const DestinationCard = ({ title, location, price, rating, image, delay }) => {
  return (
    <div className={`destination-card animate-fade-up delay-${delay}`}>
      <div className="card-image-wrapper">
        <div className="image-overlay"></div>
        <img src={image} alt={title} className="card-image" />
        <div className="card-badge">Premium</div>
        <div className="card-rating">
          <span className="star-icon">★</span> {rating}
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-title title-font">{title}</h3>
        <p className="card-location">
          <svg className="location-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          {location}
        </p>
        <div className="card-footer">
          <div className="card-price">
            <span className="price-amount">${price}</span>
            <span className="price-suffix">/person</span>
          </div>
          <button className="btn-explore">
            Explore
            <svg className="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;

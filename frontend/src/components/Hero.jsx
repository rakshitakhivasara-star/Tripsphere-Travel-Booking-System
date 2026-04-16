import './Hero.css';

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="title-font animate-fade-up">
          Discover India's<br />
          <span className="text-gradient">Most Memorable Journeys</span>
        </h1>
        <p className="hero-subtitle animate-fade-up delay-1">
          From Himalayan escapes to coastal retreats, explore stays, tours, and transport built for travel across India.
        </p>
        
        <div className="search-bar animate-fade-up delay-2">
          <div className="search-input-group">
            <label>Location</label>
            <input type="text" placeholder="Jaipur, Goa, Manali..." />
          </div>
          <div className="search-divider"></div>
          <div className="search-input-group">
            <label>Date</label>
            <input type="text" placeholder="Add dates" />
          </div>
          <div className="search-divider"></div>
          <div className="search-input-group">
            <label>Guests</label>
            <input type="text" placeholder="Add guests" />
          </div>
          <button className="btn-search">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;

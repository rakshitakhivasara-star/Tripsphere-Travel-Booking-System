import { useEffect, useRef, useState } from 'react';
import './DestinationCard.css';
import { formatCurrencyINR } from '../utils/formatters';

const DestinationCardFixed = ({
  title,
  location,
  price,
  rating,
  image,
  delay,
  description,
  onClick,
  fallbackColor,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imgRef = useRef(null);

  // If the image prop changes (e.g. data reload), reset
  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [image]);

  // Handle already-cached images that fire onLoad before React attaches handlers
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, []);

  const initials = title ? title.substring(0, 2).toUpperCase() : '??';
  const accentColor = fallbackColor || '#1e3a5f';

  const starsCount = Math.round(rating);

  return (
    <div
      className={`dest-card anim-up delay-${Math.min(delay, 12)}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Explore ${title}`}
    >
      {/* ── Image area ── */}
      <div className="dest-img-wrap">
        {/* Gradient overlay always on top */}
        <div className="dest-img-overlay" />

        {/* Placeholder / error state */}
        {(!imgLoaded || imgError) && (
          <div
            className="dest-placeholder"
            style={{
              background: `linear-gradient(145deg, ${accentColor}dd 0%, ${accentColor}44 100%)`,
            }}
          >
            {imgError ? (
              <div className="dest-ph-inner">
                <span className="dest-ph-initials" style={{ color: '#fff' }}>{initials}</span>
                <span className="dest-ph-name">{title}</span>
              </div>
            ) : (
              <div className="dest-ph-inner">
                <span className="dest-ph-spinner" />
              </div>
            )}
          </div>
        )}

        {/* Real image */}
        {!imgError && image && (
          <img
            ref={imgRef}
            src={image}
            alt={title}
            className={`dest-img ${imgLoaded ? 'is-loaded' : ''}`}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(false);
            }}
          />
        )}

        {/* Badges */}
        <span className="dest-badge">Premium</span>
        <span className="dest-rating">
          ★ {Number(rating).toFixed(1)}
        </span>
      </div>

      {/* ── Content area ── */}
      <div className="dest-body">
        <h3 className="dest-title">{title}</h3>

        <p className="dest-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {location}
        </p>

        {description && (
          <p className="dest-desc">{description}</p>
        )}

        <div className="dest-footer">
          <div className="dest-price-wrap">
            <span className="dest-price">{formatCurrencyINR(price)}</span>
            <span className="dest-price-label">/ person</span>
          </div>
          <button className="dest-btn" type="button" onClick={onClick} aria-label={`Explore ${title}`}>
            Explore
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCardFixed;

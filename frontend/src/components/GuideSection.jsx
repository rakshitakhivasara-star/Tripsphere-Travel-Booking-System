import { useState, useEffect } from 'react';
import './GuideSection.css';
import { formatCurrencyINR } from '../utils/formatters';

const fallbackGuides = [
  {
    _id: '1',
    name: 'Ananya Mehta',
    bio: 'Specialist in heritage walks, bazaars, and regional food trails across Rajasthan.',
    languages: ['English', 'Hindi'],
    experienceYears: 8,
    rating: 4.9,
    hourlyRate: 1800,
    profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    _id: '2',
    name: 'Rohan Nair',
    bio: 'Based in Kochi, I curate culture-rich backwater routes, spice market walks, and local art experiences.',
    languages: ['English', 'Malayalam', 'Hindi'],
    experienceYears: 12,
    rating: 5.0,
    hourlyRate: 2200,
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'
  },
  {
    _id: '3',
    name: 'Imran Khan',
    bio: 'Adventure-focused host for Kashmir, Himachal, and Ladakh routes with strong local terrain knowledge.',
    languages: ['English', 'Hindi', 'Urdu'],
    experienceYears: 5,
    rating: 4.8,
    hourlyRate: 1600,
    profileImage: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&w=400&q=80'
  }
];

const FALLBACK_GUIDE_IMAGE = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80';

const GuideSection = ({ user, onRequireAuth, onInitPayment }) => {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGuides = async () => {
      try {
        const response = await fetch('/api/guides');
        const data = await response.json();
        if (data && data.length > 0) {
          setGuides(data);
        } else {
          setGuides(fallbackGuides);
        }
      } catch (err) {
        console.error("Error fetching guides:", err);
        setGuides(fallbackGuides);
      } finally {
        setLoading(false);
      }
    };
    
    fetchGuides();
  }, []);

  const handleHireGuide = (guide) => {
    if (!user) {
      if (onRequireAuth) onRequireAuth();
      return;
    }
    
    // Estimate 4 hours hire for UI simplicity
    const estimatedHours = 4;
    const totalPrice = estimatedHours * guide.hourlyRate;
    
    if (onInitPayment) {
      onInitPayment(
        totalPrice,
        `Hire Guide: ${guide.name} (Estimated ${estimatedHours} hours)`,
        async (txDetails) => {
          try {
            const res = await fetch('/api/bookings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
              body: JSON.stringify({
                userId: user._id,
                guideId: guide._id,
                bookingType: 'guide',
                destinationId: null,
                checkIn: new Date().toISOString().split('T')[0], // Default today
                checkOut: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0],
                persons: 1,
                totalPrice: totalPrice,
                transactionId: txDetails.transactionId
              })
            });
            if(res.ok) {
              alert(`Success! You have officially hired ${guide.name}.\nThe reservation has been added to your Bookings History.`);
            } else {
              alert("Payment succeeded but booking formulation failed.");
            }
          } catch(err) {
            console.error(err);
          }
        }
      );
    }
  };

  return (
    <section className="section-guides" id="guides">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">Local Experts</span>
          <h2 className="title-font">Meet Your Trip Guides</h2>
        </div>

        <div className="guides-grid">
          {loading ? (
             <p style={{ textAlign: 'center', color: '#fff', gridColumn: '1 / -1' }}>Loading guides...</p>
          ) : (
            guides.map((guide, index) => (
              <div key={guide._id || index} className={`guide-card animate-fade-up delay-${(index % 3) + 1}`}>
                <div className="guide-header">
                  <img
                    src={guide.profileImage || FALLBACK_GUIDE_IMAGE}
                    alt={guide.name}
                    className="guide-avatar"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_GUIDE_IMAGE;
                    }}
                  />
                  <div className="guide-title-info">
                    <h3>{guide.name}</h3>
                    <div className="guide-rating">★ {guide.rating} ({guide.experienceYears}y exp)</div>
                  </div>
                </div>
                <div className="guide-body">
                  <p className="guide-bio">"{guide.bio}"</p>
                  <div className="guide-languages">
                    <strong>Speaks:</strong>
                    {guide.languages && guide.languages.map((lang, i) => (
                      <span key={i} className="lang-dot">{lang}</span>
                    ))}
                  </div>
                </div>
                <div className="guide-footer">
                  <div className="guide-rate">
                    <span className="amount">{formatCurrencyINR(guide.hourlyRate)}</span>
                    <span className="suffix">/hr</span>
                  </div>
                  <button className="btn-guide-hire" onClick={() => handleHireGuide(guide)}>Hire Guide</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default GuideSection;

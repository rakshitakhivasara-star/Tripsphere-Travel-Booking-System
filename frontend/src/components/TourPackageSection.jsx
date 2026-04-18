import { useState, useEffect } from 'react';
import './TourPackageSection.css';
import { formatCurrencyINR } from '../utils/formatters';

const fallbackPackages = [
  {
    _id: '1',
    title: 'Kerala Backwaters Retreat',
    durationDays: 7,
    price: 24900,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Houseboat stay', 'Village tour', 'Sunset cruise'],
    includes: ['Breakfast', 'Local Transport', 'Guide'],
    itinerary: [
      { day: 1, title: 'Arrival in Kochi', activities: 'Hotel check-in and heritage waterfront walk.' },
      { day: 2, title: 'Backwater Cruise', activities: 'Houseboat journey through Alleppey canals.' },
      { day: 3, title: 'Village Experience', activities: 'Local cuisine tasting and canoe ride.' }
    ]
  },
  {
    _id: '2',
    title: 'Himachal Mountain Escape',
    durationDays: 5,
    price: 21900,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Snow points', 'Valley stays', 'Guided sightseeing'],
    includes: ['Accommodation', 'Transport', 'Breakfast'],
    itinerary: [
      { day: 1, title: 'Arrival in Manali', activities: 'Check in and evening market walk.' },
      { day: 2, title: 'Solang Valley', activities: 'Adventure activities and scenic viewpoints.' },
      { day: 3, title: 'Naggar & Cafes', activities: 'Art, culture, and mountain leisure.' }
    ]
  },
  {
    _id: '3',
    title: 'Rajasthan Royal Circuit',
    durationDays: 6,
    price: 28900,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Fort tours', 'Desert camp', 'Heritage stays'],
    includes: ['Heritage hotel', 'Breakfast', 'Private transport'],
    itinerary: [
      { day: 1, title: 'Arrival in Jaipur', activities: 'Check-in and evening bazaar visit.' },
      { day: 2, title: 'Amber Fort & City Palace', activities: 'Guided royal heritage tour.' },
      { day: 3, title: 'Jaisalmer Desert Evening', activities: 'Cultural show and desert dinner.' }
    ]
  },
  {
    _id: '4',
    title: 'Goa Beach Holiday',
    durationDays: 4,
    price: 18500,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Beach hopping', 'Water sports', 'Nightlife'],
    includes: ['Beach resort', 'Breakfast', 'Airport transfer'],
    itinerary: [
      { day: 1, title: 'Arrival in Goa', activities: 'Check-in at beach resort, sunset walk at Baga Beach.' },
      { day: 2, title: 'North Goa Explorer', activities: 'Visit Fort Aguada, Anjuna Flea Market, and water sports.' },
      { day: 3, title: 'South Goa Serenity', activities: 'Palolem Beach, dolphin spotting, and spice plantation tour.' },
      { day: 4, title: 'Departure', activities: 'Leisure morning and airport transfer.' }
    ]
  },
  {
    _id: '5',
    title: 'Varanasi Spiritual Journey',
    durationDays: 3,
    price: 14900,
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Ganga Aarti', 'Temple visits', 'Boat ride at dawn'],
    includes: ['Hotel', 'Guide', 'Meals'],
    itinerary: [
      { day: 1, title: 'Arrival in Varanasi', activities: 'Evening Ganga Aarti ceremony at Dashashwamedh Ghat.' },
      { day: 2, title: 'Sacred City Tour', activities: 'Sunrise boat ride, Kashi Vishwanath Temple, and silk weaving.' },
      { day: 3, title: 'Sarnath Excursion', activities: 'Visit the Buddhist pilgrimage site and departure.' }
    ]
  },
  {
    _id: '6',
    title: 'Northeast Adventure Trail',
    durationDays: 8,
    price: 35900,
    image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Monasteries', 'Mountain passes', 'Living bridges'],
    includes: ['All meals', 'Jeep safari', 'Permits'],
    itinerary: [
      { day: 1, title: 'Arrival in Gangtok', activities: 'Check-in and MG Marg evening walk.' },
      { day: 2, title: 'Tsomgo Lake & Nathu La', activities: 'High altitude lake visit and border pass excursion.' },
      { day: 3, title: 'Pelling & Ravangla', activities: 'Buddha Park, Skywalk, and Kanchenjunga views.' }
    ]
  }
];

const FALLBACK_PACKAGE_IMAGE = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80';

const TourPackageSection = ({ user, onRequireAuth, onInitPayment }) => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState('predefined'); // 'predefined' or 'planner'

  // Predefined Filters
  const [maxBudget, setMaxBudget] = useState(50000);
  
  // Package Modal (Itinerary View)
  const [selectedPkg, setSelectedPkg] = useState(null);
  
  // Reviews
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');

  // Custom Trip Planner Form
  const [plannerData, setPlannerData] = useState({
    destination: '',
    budget: '',
    duration: '',
    travelers: 1,
    interests: 'adventure'
  });
  const [plannerStatus, setPlannerStatus] = useState(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch('/api/tour-packages');
        const data = await response.json();
        
        let pkgs = data && data.length > 0 ? data : fallbackPackages;
        setPackages(pkgs);
        if (pkgs.length > 0) {
          const maxPriceFound = Math.max(...pkgs.map(p => p.price));
          setMaxBudget(maxPriceFound > 0 ? maxPriceFound + 5000 : 50000);
        }
      } catch (err) {
        console.error("Error fetching packages:", err);
        setPackages(fallbackPackages);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const handleBook = () => {
    if (!user) {
      if (onRequireAuth) onRequireAuth();
      return;
    }
    onInitPayment(
      selectedPkg.price,
      `Tour Package: ${selectedPkg.title} (${selectedPkg.durationDays} Days)`,
      async (txDetails) => {
        try {
          const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
              userId: user._id,
              destinationId: selectedPkg.destination?._id || selectedPkg.destination || null,
              tourPackageId: selectedPkg._id,
              bookingType: 'tour-package',
              date: new Date().toISOString().split('T')[0],
              persons: Number(plannerData.travelers) || 1,
              totalPrice: selectedPkg.price,
              transactionId: txDetails.transactionId
            })
          });

          const data = await res.json();
          if (!res.ok) throw new Error(data.message || 'Failed to save package booking');

          alert(`Booking Confirmed for ${selectedPkg.title}!\nTxn ID: ${txDetails.transactionId}\nMethod: ${txDetails.method.toUpperCase()}`);
          setSelectedPkg(null);
        } catch (err) {
          setError(err.message);
        }
      }
    );
  };

  const openPackageModal = async (pkg) => {
    setSelectedPkg(pkg);
    setReviewsLoading(true);
    setReviewText('');
    setError('');
    try {
      const res = await fetch(`/api/reviews/TourPackage/${pkg._id}`);
      if(res.ok) setReviews(await res.json());
    } catch(e) { console.error(e) }
    setReviewsLoading(false);
  };

  const submitReview = async () => {
    if(!user) { if(onRequireAuth) onRequireAuth(); return; }
    if(!reviewText) { setError("Review text is required."); return; }
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify({
          user: user._id,
          targetType: 'TourPackage',
          targetId: selectedPkg._id,
          rating: reviewRating,
          comment: reviewText
        })
      });
      if(res.ok) {
        setReviewText('');
        const revRes = await fetch(`/api/reviews/TourPackage/${selectedPkg._id}`);
        setReviews(await revRes.json());
      } else {
        const data = await res.json();
        setError(data.error || "Failed submit");
      }
    } catch(err) { setError(err.message); }
  };

  const handlePlannerSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      if (onRequireAuth) onRequireAuth();
      return;
    }
    setPlannerStatus("loading");
    setTimeout(() => {
      setPlannerStatus("success");
    }, 1500);
  };

  const filteredPackages = packages.filter(p => p.price <= maxBudget);

  return (
    <section className="section-tours" id="tours">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">Curated Experiences</span>
          <h2 className="title-font">Trips & Tours Packages</h2>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
          <button 
            onClick={() => setActiveTab('predefined')} 
            style={{ padding: '0.8rem 2rem', background: activeTab === 'predefined' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' }}
          >
            Predefined Packages
          </button>
          <button 
            onClick={() => setActiveTab('planner')} 
            style={{ padding: '0.8rem 2rem', background: activeTab === 'planner' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' }}
          >
            Custom Trip Planner
          </button>
        </div>

        {activeTab === 'predefined' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(30, 41, 59, 0.4)', padding: '1.5rem', borderRadius: '15px', marginBottom: '2rem' }}>
              <label style={{ color: '#fff', fontWeight: 'bold' }}>Budget Target: max {formatCurrencyINR(maxBudget)}</label>
              <input 
                type="range" 
                min="5000" 
                max={Math.max(50000, ...packages.map(p => p.price))} 
                step="1000"
                value={maxBudget} 
                onChange={e => setMaxBudget(Number(e.target.value))}
                style={{ flex: 1, accentColor: 'var(--primary)' }}
              />
            </div>

            <div className="tours-grid">
              {loading ? (
                 <p style={{ textAlign: 'center', color: '#fff', gridColumn: '1 / -1' }}>Loading packages...</p>
              ) : filteredPackages.length === 0 ? (
                 <p style={{ textAlign: 'center', color: '#94A3B8', gridColumn: '1 / -1' }}>No packages found under this budget.</p>
              ) : (
                filteredPackages.map((pkg, index) => (
                  <div key={pkg._id || index} className={`tour-card animate-fade-up delay-${(index % 3) + 1}`}>
                    <div className="tour-image">
                      <img 
                        src={pkg.image || FALLBACK_PACKAGE_IMAGE} 
                        alt={pkg.title} 
                        className="tour-img-element"
                        onError={(e) => { e.target.src = FALLBACK_PACKAGE_IMAGE; }}
                        loading="lazy"
                      />
                      <div className="tour-image-overlay"></div>
                      <div className="tour-duration">{pkg.durationDays} Days</div>
                    </div>
                    <div className="tour-info">
                      <h3>{pkg.title}</h3>
                      <ul className="tour-highlights">
                        {(pkg.highlights && pkg.highlights.length > 0 ? pkg.highlights.slice(0, 3) : ['Guided Tours', 'Transport Included', 'Accommodation']).map((highlight, i) => (
                          <li key={i}>✓ {highlight}</li>
                        ))}
                      </ul>
                      <div className="tour-footer">
                        <span className="tour-price">From {formatCurrencyINR(pkg.price)}</span>
                        <button className="btn-tour-book" onClick={() => openPackageModal(pkg)}>View Itinerary</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* Custom Trip Planner Tab */}
        {activeTab === 'planner' && (
          <div style={{ maxWidth: '600px', margin: '0 auto', background: 'rgba(30, 41, 59, 0.6)', padding: '2.5rem', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 className="title-font" style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.8rem', textAlign: 'center' }}>Let Us Plan It For You</h3>
            <p style={{ color: '#94A3B8', textAlign: 'center', marginBottom: '2rem' }}>Tell us your preferences and our travel experts will curate a fully customized itinerary for you.</p>

            {plannerStatus === 'success' ? (
              <div style={{ background: '#10B98122', border: '1px solid #10B981', color: '#10B981', padding: '1.5rem', borderRadius: '10px', textAlign: 'center' }}>
                <h4 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>Request Submitted!</h4>
                <p>Our custom planners are reviewing your details and will email your personalized itinerary shortly.</p>
                <button onClick={() => setPlannerStatus(null)} className="btn-primary" style={{ marginTop: '1rem' }}>Plan Another Trip</button>
              </div>
            ) : (
              <form onSubmit={handlePlannerSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ color: '#fff', fontSize: '0.9rem' }}>Dream Destination</label>
                  <input type="text" value={plannerData.destination} onChange={e => setPlannerData({...plannerData, destination: e.target.value})} required placeholder="e.g. Udaipur, Rajasthan" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.8rem', borderRadius: '8px' }} />
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <label style={{ color: '#fff', fontSize: '0.9rem' }}>Total Budget (INR)</label>
                    <input type="number" min="5000" value={plannerData.budget} onChange={e => setPlannerData({...plannerData, budget: e.target.value})} required placeholder="25000" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.8rem', borderRadius: '8px' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <label style={{ color: '#fff', fontSize: '0.9rem' }}>Duration (Days)</label>
                    <input type="number" min="1" value={plannerData.duration} onChange={e => setPlannerData({...plannerData, duration: e.target.value})} required placeholder="7" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.8rem', borderRadius: '8px' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <label style={{ color: '#fff', fontSize: '0.9rem' }}>Travelers</label>
                    <input type="number" min="1" value={plannerData.travelers} onChange={e => setPlannerData({...plannerData, travelers: e.target.value})} required style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.8rem', borderRadius: '8px' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <label style={{ color: '#fff', fontSize: '0.9rem' }}>Main Interest</label>
                    <select value={plannerData.interests} onChange={e => setPlannerData({...plannerData, interests: e.target.value})} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.8rem', borderRadius: '8px' }}>
                      <option value="adventure">Adventure & Outdoors</option>
                      <option value="relaxation">Relaxation & Beaches</option>
                      <option value="culture">Culture & History</option>
                      <option value="food">Culinary Experiences</option>
                    </select>
                  </div>
                </div>

                <button type="submit" disabled={plannerStatus === 'loading'} className="btn-primary" style={{ padding: '1rem', marginTop: '1rem' }}>
                  {plannerStatus === 'loading' ? 'Generating Ideas...' : 'Request Custom Itinerary'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Package Itinerary Modal */}
      {selectedPkg && (
        <div className="modal-overlay" style={{ zIndex: 10000, position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="hotel-modal" style={{ background: '#1E293B', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '2.5rem', borderRadius: '20px', width: '90%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
            <button onClick={() => setSelectedPkg(null)} style={{ position: 'absolute', top: '1rem', right: '1.5rem', background: 'transparent', color: '#fff', fontSize: '2rem', cursor: 'pointer', border: 'none' }}>×</button>
            
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 350px' }}>
                <img src={selectedPkg.image || 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop'} alt={selectedPkg.title} style={{ width: '100%', borderRadius: '15px', marginBottom: '1rem', height: '240px', objectFit: 'cover' }} />
                <h3 className="title-font" style={{ color: '#fff', fontSize: '1.8rem', marginBottom: '0.5rem' }}>{selectedPkg.title}</h3>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{selectedPkg.durationDays} Days</span>
                  <span style={{ color: '#94A3B8' }}>•</span>
                  <span style={{ color: 'var(--secondary)', fontWeight: 'bold' }}>Total: {formatCurrencyINR(selectedPkg.price)}</span>
                </div>
                
                <h4 style={{ color: '#fff', marginBottom: '0.5rem', marginTop: '1.5rem' }}>What's Included</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {(selectedPkg.includes || ['Accommodation', 'Transport', 'Guide']).map((inc, i) => (
                    <span key={i} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '0.3rem 0.6rem', borderRadius: '5px', fontSize: '0.85rem' }}>✓ {inc}</span>
                  ))}
                </div>

                <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1.5rem 0' }} />
                <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Reviews ({reviews.length})</h4>
                {reviewsLoading ? <p>Loading reviews...</p> : reviews.length === 0 ? <p style={{ color: '#94A3B8' }}>No reviews yet.</p> : (
                  <div style={{ maxHeight: '150px', overflowY: 'auto', paddingRight: '10px' }}>
                    {reviews.map(r => (
                      <div key={r._id} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '10px', marginBottom: '0.8rem' }}>
                        <p style={{ color: '#fff', fontWeight: 'bold' }}>{r.user?.name || 'Guest'} <span style={{ color: 'var(--accent)' }}>★ {r.rating}</span></p>
                        <p style={{ color: '#CBD5E1', fontSize: '0.9rem', marginTop: '0.5rem' }}>{r.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
                {user && (
                  <div style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '10px' }}>
                    <h4 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1rem' }}>Write a Review</h4>
                    {error && <p style={{color: '#ef4444', fontSize: '0.8rem'}}>{error}</p>}
                    <select value={reviewRating} onChange={e=>setReviewRating(Number(e.target.value))} style={{ padding:'0.5rem', borderRadius:'5px', marginBottom:'0.5rem', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <option value="5">5 Stars - Excellent</option>
                      <option value="4">4 Stars - Good</option>
                      <option value="3">3 Stars - Average</option>
                      <option value="2">2 Stars - Poor</option>
                      <option value="1">1 Star - Terrible</option>
                    </select>
                    <textarea value={reviewText} onChange={e=>setReviewText(e.target.value)} placeholder="Share your experience..." style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', minHeight: '60px', marginBottom: '0.5rem' }} />
                    <button onClick={submitReview} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Post Review</button>
                  </div>
                )}
              </div>

              <div style={{ flex: '1 1 300px', paddingLeft: '1rem', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                <h3 style={{ color: '#FBBF24', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Daily Itinerary</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '10px' }}>
                  {(selectedPkg.itinerary && selectedPkg.itinerary.length > 0 ? selectedPkg.itinerary : [
                    { day: 1, title: 'Check-in & Welcome', activities: 'Arrive at destination, hotel transfer.' },
                    { day: 2, title: 'Guided Explorer Tour', activities: 'Full day of sightseeing highlights.' },
                    { day: '...', title: 'Leisure & Activities', activities: 'Free time to explore independently.' },
                    { day: selectedPkg.durationDays, title: 'Departure', activities: 'Breakfast and airport transfer.' }
                  ]).map((item, index) => (
                    <div key={index} style={{ display: 'flex', gap: '1rem' }}>
                      <div style={{ minWidth: '50px', background: 'var(--primary)', color: '#fff', padding: '0.5rem', borderRadius: '8px', textAlign: 'center', height: 'fit-content' }}>
                        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Day</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{item.day}</div>
                      </div>
                      <div>
                        <h4 style={{ color: '#fff', marginBottom: '0.3rem' }}>{item.title}</h4>
                        <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: '1.5' }}>{item.activities}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '2rem' }}>
                  <button className="btn-primary" onClick={handleBook} style={{ width: '100%', padding: '1rem' }}>
                    Confirm & Book Package
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TourPackageSection;

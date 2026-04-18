import { useState, useEffect } from 'react';
import './HotelSection.css';
import { formatCurrencyINR } from '../utils/formatters';

// Keyword-based Unsplash hotel images — always load in browsers

const fallbackHotels = [
  {
    _id: 'f1',
    name: 'The Oberoi Amarvilas',
    location: 'Agra, Uttar Pradesh',
    description: 'Experience royal splendor with a breathtaking view of the Taj Mahal from every room.',
    pricePerNight: 45000,
    rating: 4.9,
    amenities: ['Spa', 'Pool', 'Free WiFi', 'Taj View'],
    image: 'https://source.unsplash.com/featured/900x600/?hotel,pool,luxury,agra'
  },
  {
    _id: 'f2',
    name: 'Taj Lake Palace',
    location: 'Udaipur, Rajasthan',
    description: 'An iconic floating marble palace in the middle of Lake Pichola.',
    pricePerNight: 55000,
    rating: 5.0,
    amenities: ['Lake View', 'Heritage stay', 'Boating', 'Spa'],
    image: 'https://source.unsplash.com/featured/900x600/?palace,hotel,lake,udaipur,rajasthan'
  },
  {
    _id: 'f3',
    name: 'Burj Al Arab',
    location: 'Dubai, UAE',
    description: "The world's most luxurious hotel, known for its sail-shaped silhouette.",
    pricePerNight: 120000,
    rating: 5.0,
    amenities: ['Private Beach', 'Personal Butler', 'Underwater Dining'],
    image: 'https://source.unsplash.com/featured/900x600/?dubai,luxury,hotel,burj,skyscraper'
  },
  {
    _id: 'f4',
    name: 'Wildflower Hall',
    location: 'Shimla, Himachal Pradesh',
    description: "Stay in nature's lap with views of the snow-clad Himalayas.",
    pricePerNight: 32000,
    rating: 4.8,
    amenities: ['Heated Pool', 'Ice Rink', 'Mountain View'],
    image: 'https://source.unsplash.com/featured/900x600/?mountain,resort,snow,himalaya,india'
  },
  {
    _id: 'f5',
    name: 'Ananda in the Himalayas',
    location: 'Rishikesh, Uttarakhand',
    description: 'A world-renowned spiritual path to health and wellness.',
    pricePerNight: 50000,
    rating: 5.0,
    amenities: ['Yoga', 'Meditation', 'Ayurveda', 'Ganges View'],
    image: 'https://source.unsplash.com/featured/900x600/?spa,wellness,resort,yoga,india'
  },
  {
    _id: 'f6',
    name: 'St. Regis Mumbai',
    location: 'Mumbai, Maharashtra',
    description: 'The highest hotel in India, offering timeless luxury.',
    pricePerNight: 18000,
    rating: 4.7,
    amenities: ['Nightclub', 'Sky Lounge', '24/7 Butler'],
    image: 'https://source.unsplash.com/featured/900x600/?luxury,hotel,city,mumbai,india'
  },
  {
    _id: 'f7',
    name: 'The Ritz-Carlton',
    location: 'Bangalore, Karnataka',
    description: 'Modern luxury with a legendary legacy in the heart of the Garden City.',
    pricePerNight: 16000,
    rating: 4.8,
    amenities: ['Spa', 'Fine Dining', 'City View'],
    image: 'https://source.unsplash.com/featured/900x600/?hotel,lobby,interior,luxury,modern'
  },
  {
    _id: 'f8',
    name: 'Grand Hyatt Kochi Bolgatty',
    location: 'Kochi, Kerala',
    description: 'Waterfront resort offering views of the Vembanad Lake.',
    pricePerNight: 13000,
    rating: 4.8,
    amenities: ['Lake View', 'Infinity Pool', 'Ayurvedic Spa'],
    image: 'https://source.unsplash.com/featured/900x600/?infinity,pool,waterfront,resort,kerala'
  },
  {
    _id: 'f9',
    name: 'Evolve Back Kabini',
    location: 'Kabini, Karnataka',
    description: 'Spirit of the land resort inspired by the local Kadukuruba tribe.',
    pricePerNight: 42000,
    rating: 4.9,
    amenities: ['River Safari', 'Wildlife', 'Tribal Village Visit'],
    image: 'https://source.unsplash.com/featured/900x600/?jungle,lodge,wildlife,india,nature'
  },
  {
    _id: 'f10',
    name: 'The Tamara Coorg',
    location: 'Coorg, Karnataka',
    description: 'A nature-centric luxury resort offering plantation tours and bird watching.',
    pricePerNight: 24000,
    rating: 4.9,
    amenities: ['Plantation Walk', 'Falls View', 'Trekking'],
    image: 'https://source.unsplash.com/featured/900x600/?plantation,coffee,resort,coorg,india'
  },
  {
    _id: 'f11',
    name: 'Samode Palace',
    location: 'Jaipur, Rajasthan',
    description: 'A 475-year-old royal palace with hand-painted interiors and rooftop pool.',
    pricePerNight: 38000,
    rating: 4.8,
    amenities: ['Heritage Rooms', 'Rooftop Pool', 'Royal Dining', 'Desert Safari'],
    image: 'https://source.unsplash.com/featured/900x600/?rajasthan,palace,heritage,jaipur,hotel'
  },
  {
    _id: 'f12',
    name: 'The Leela Goa',
    location: 'Cavelossim Beach, Goa',
    description: 'A beachfront paradise with Portuguese-Goan architecture and lagoon pools.',
    pricePerNight: 28000,
    rating: 4.8,
    amenities: ['Private Beach', 'Lagoon Pool', 'Water Sports', 'Beach Bar'],
    image: 'https://source.unsplash.com/featured/900x600/?goa,beach,resort,tropical,india'
  }
];

const HotelSection = ({ user, onRequireAuth, onInitPayment }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchLocation, setSearchLocation] = useState('');
  const [sortBy, setSortBy] = useState('');
  
  // Booking states
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingRes, setBookingRes] = useState(null);
  const [error, setError] = useState(null);
  
  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async (e) => {
    if(e) e.preventDefault();
    setLoading(true);
    try {
      const url = searchLocation ? `/api/hotels?location=${encodeURIComponent(searchLocation)}` : '/api/hotels';
      const response = await fetch(url);
      const data = await response.json();
      let sortedData = data || [];
      
      // If none found remotely, use fallback and apply search
      if (sortedData.length === 0) {
        if (searchLocation) {
          sortedData = fallbackHotels.filter(h => h.location.toLowerCase().includes(searchLocation.toLowerCase()));
        } else {
          sortedData = [...fallbackHotels];
        }
      }

      setHotels(sortedData);
    } catch (err) {
      console.error("Error fetching hotels:", err);
      let fallback = [...fallbackHotels];
      if (searchLocation) fallback = fallback.filter(h => h.location.toLowerCase().includes(searchLocation.toLowerCase()));
      setHotels(fallback);
    } finally {
      setLoading(false);
    }
  };

  const handlePriceAlert = async () => {
    if (!user) {
      onRequireAuth();
      return;
    }
    try {
      await fetch('/api/notifications/simulate-price-drop', { 
        method: 'POST', 
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } 
      });
      alert("Price drop alert configured! We will notify you if hotel fares drop for this location.");
    } catch (e) {
      console.error(e);
    }
  };

  const openBookingModal = async (hotel) => {
    if (!user) {
      onRequireAuth();
      return;
    }
    setSelectedHotel(hotel);
    setCheckIn('');
    setCheckOut('');
    setGuests(1);
    setBookingRes(null);
    setError(null);
    
    // Fetch Reviews
    setReviewsLoading(true);
    try {
      const res = await fetch(`/api/reviews/Hotel/${hotel._id}`);
      if(res.ok) {
        const revData = await res.json();
        setReviews(revData);
      }
    } catch(e) {
      console.error(e);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleBook = async () => {
    if (!checkIn || !checkOut) {
      setError("Please select check-in and check-out dates.");
      return;
    }
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const timeDiff = d2.getTime() - d1.getTime();
    if(timeDiff <= 0) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
    const totalPrice = days * selectedHotel.pricePerNight * guests;

    onInitPayment(
      totalPrice, 
      `Hotel Reservation: ${selectedHotel.name} (${days} nights)`,
      async (txDetails) => {
        setBookingLoading(true);
        setError(null);

        try {
          const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: user._id,
              hotelId: selectedHotel._id,
              checkIn,
              checkOut,
              persons: guests,
              totalPrice,
              transactionId: txDetails.transactionId
            })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.message || 'Booking failed');
          
          setBookingRes({ ...data, days, totalPrice });
        } catch (err) {
          setError(err.message);
        } finally {
          setBookingLoading(false);
        }
      }
    );
  };

  const submitReview = async () => {
    if(!user) { onRequireAuth(); return; }
    if(!reviewText) { setError("Review text is required."); return; }
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify({
          user: user._id,
          targetType: 'Hotel',
          targetId: selectedHotel._id,
          rating: reviewRating,
          comment: reviewText
        })
      });
      if(res.ok) {
        setReviewText('');
        const revRes = await fetch(`/api/reviews/Hotel/${selectedHotel._id}`);
        setReviews(await revRes.json());
      } else {
        const data = await res.json();
        setError(data.error || "Failed to submit review");
      }
    } catch(err) { setError(err.message); }
  };

  const calculateTotalPrice = () => {
    if(checkIn && checkOut) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      const timeDiff = d2.getTime() - d1.getTime();
      if(timeDiff > 0) {
        const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
        return days * selectedHotel.pricePerNight * guests;
      }
    }
    return 0;
  };

  const displayedHotels = [...hotels];
  if (sortBy === 'price-low') {
    displayedHotels.sort((a, b) => a.pricePerNight - b.pricePerNight);
  } else if (sortBy === 'price-high') {
    displayedHotels.sort((a, b) => b.pricePerNight - a.pricePerNight);
  } else if (sortBy === 'rating') {
    displayedHotels.sort((a, b) => b.rating - a.rating);
  }

  return (
    <section className="section-hotels" id="hotels">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">Luxury Stays</span>
          <h2 className="title-font">Premium Accommodations</h2>
        </div>

        <form onSubmit={fetchHotels} className="hotel-search-bar" style={{ display: 'flex', gap: '1rem', background: 'rgba(30, 41, 59, 0.7)', padding: '1.5rem', borderRadius: '15px', marginBottom: '3rem', border: '1px solid rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ color: '#94A3B8', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>City / Location</label>
            <input 
              type="text" 
              placeholder="Where do you want to stay?" 
              value={searchLocation} 
              onChange={e => setSearchLocation(e.target.value)} 
              style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff', padding: '0.9rem', borderRadius: '8px', fontSize: '1rem', width: '100%' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ color: '#94A3B8', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Sort & Compare</label>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff', padding: '0.9rem', borderRadius: '8px', fontSize: '1rem' }}>
              <option value="">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignSelf: 'flex-end' }}>
            <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '0.9rem 2rem' }}>
              {loading ? 'Searching...' : 'Search'}
            </button>
            <button type="button" onClick={handlePriceAlert} className="btn-alert" style={{ background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.9rem 1.5rem', cursor: 'pointer', fontWeight: 600 }}>
              🔔 Watch Prices
            </button>
          </div>
        </form>

        <div className="hotels-grid">
          {loading ? (
             <p style={{ textAlign: 'center', color: '#fff', gridColumn: '1 / -1' }}>Loading hotels...</p>
          ) : displayedHotels.length === 0 ? (
             <p style={{ textAlign: 'center', color: '#94A3B8', gridColumn: '1 / -1' }}>No hotels found for this location.</p>
          ) : (
            displayedHotels.map((hotel, index) => (
              <div key={hotel._id || index} className={`hotel-card animate-fade-up delay-${(index % 3) + 1}`}>
                <div className="hotel-image-wrapper">
                  <img src={hotel.image} alt={hotel.name} className="hotel-image" />
                  <div className="hotel-rating">★ {hotel.rating}</div>
                </div>
                <div className="hotel-info">
                  <h3>{hotel.name}</h3>
                  <p className="hotel-location">{hotel.location}</p>
                  <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '1rem' }}>{hotel.description}</p>
                  
                  <div className="hotel-amenities">
                    {hotel.amenities && hotel.amenities.map((amenity, i) => (
                      <span key={i} className="amenity-tag">{amenity}</span>
                    ))}
                  </div>

                  <div className="hotel-footer">
                    <div className="hotel-price">
                      <span className="amount">{formatCurrencyINR(hotel.pricePerNight)}</span>
                      <span className="suffix">/night</span>
                    </div>
                    <button className="btn-hotel-book" onClick={() => openBookingModal(hotel)}>Reserve</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Hotel Booking / Details Modal */}
      {selectedHotel && (
        <div className="modal-overlay" style={{ zIndex: 10000, position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="hotel-modal" style={{ background: '#1E293B', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '2.5rem', borderRadius: '20px', width: '90%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
            <button onClick={() => setSelectedHotel(null)} style={{ position: 'absolute', top: '1rem', right: '1.5rem', background: 'transparent', color: '#fff', fontSize: '2rem', cursor: 'pointer', border: 'none' }}>×</button>
            
            {!bookingRes ? (
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 300px' }}>
                  <img src={selectedHotel.image} alt={selectedHotel.name} style={{ width: '100%', borderRadius: '15px', marginBottom: '1rem', height: '240px', objectFit: 'cover' }} />
                  <h3 className="title-font" style={{ color: '#fff', fontSize: '1.8rem', marginBottom: '0.5rem' }}>{selectedHotel.name}</h3>
                  <p style={{ color: '#94A3B8', marginBottom: '1rem' }}>{selectedHotel.location}</p>
                  <p style={{ color: '#E2E8F0', marginBottom: '1rem', lineHeight: '1.6' }}>{selectedHotel.description}</p>
                  <div className="hotel-amenities">
                    {selectedHotel.amenities && selectedHotel.amenities.map((amenity, i) => (
                       <span key={i} className="amenity-tag" style={{ background: 'var(--primary)', color: '#fff' }}>{amenity}</span>
                    ))}
                  </div>

                  <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1.5rem 0' }} />
                  <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Reviews ({reviews.length})</h4>
                  {reviewsLoading ? <p>Loading reviews...</p> : reviews.length === 0 ? <p style={{ color: '#94A3B8' }}>No reviews yet.</p> : (
                    <div style={{ maxHeight: '200px', overflowY: 'auto', paddingRight: '10px' }}>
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
                      <select value={reviewRating} onChange={e=>setReviewRating(Number(e.target.value))} style={{ padding:'0.5rem', borderRadius:'5px', marginBottom:'0.5rem', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <option value="5">5 Stars - Excellent</option>
                        <option value="4">4 Stars - Good</option>
                        <option value="3">3 Stars - Average</option>
                        <option value="2">2 Stars - Poor</option>
                        <option value="1">1 Star - Terrible</option>
                      </select>
                      <textarea value={reviewText} onChange={e=>setReviewText(e.target.value)} placeholder="Share your experience..." style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', minHeight: '80px', marginBottom: '0.5rem' }} />
                      <button onClick={submitReview} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Post Review</button>
                    </div>
                  )}
                </div>

                <div style={{ flex: '1 1 300px', background: 'rgba(0,0,0,0.2)', padding: '2rem', borderRadius: '15px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3 style={{ color: '#FBBF24', fontSize: '1.5rem' }}>Book Your Stay</h3>
                  <p style={{ color: '#94A3B8' }}><strong>{formatCurrencyINR(selectedHotel.pricePerNight)}</strong> / night</p>
                  
                  {error && <div style={{ background: '#EF444422', border: '1px solid #EF4444', color: '#EF4444', padding: '0.8rem', borderRadius: '8px' }}>{error}</div>}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ color: '#fff' }}>Check In</label>
                    <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ color: '#fff' }}>Check Out</label>
                    <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ color: '#fff' }}>Guests</label>
                    <input type="number" min="1" max="10" value={guests} onChange={e => setGuests(parseInt(e.target.value) || 1)} style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#fff' }} />
                  </div>

                  <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
                      <span>Total Price:</span>
                      <span>{formatCurrencyINR(calculateTotalPrice())}</span>
                    </div>
                    <button className="btn-primary" onClick={handleBook} disabled={bookingLoading || !checkIn || !checkOut} style={{ width: '100%', padding: '1rem' }}>
                      {bookingLoading ? 'Processing...' : 'Confirm Reservation'}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ background: '#fff', color: '#000', padding: '3rem', borderRadius: '15px', textAlign: 'center' }}>
                <h2 className="title-font" style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '2.5rem' }}>Booking Confirmed!</h2>
                <div style={{ margin: '2rem 0', padding: '2rem', border: '2px dashed #CBD5E1', borderRadius: '10px', textAlign: 'left' }}>
                  <p style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}><strong>Guest:</strong> {user?.name}</p>
                  <p style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}><strong>Hotel:</strong> {selectedHotel.name}</p>
                  <p style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}><strong>Dates:</strong> {checkIn} to {checkOut} ({bookingRes.days} nights)</p>
                  <p style={{ fontSize: '1.1rem', marginBottom: '0.8rem' }}><strong>Guests:</strong> {guests}</p>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '1.5rem', borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>Total Paid: {formatCurrencyINR(bookingRes.totalPrice)}</h3>
                </div>
                <button className="btn-primary" onClick={() => setSelectedHotel(null)} style={{ padding: '1rem 3rem' }}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default HotelSection;
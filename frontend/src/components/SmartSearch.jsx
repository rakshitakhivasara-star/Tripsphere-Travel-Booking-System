import { useState, useEffect } from 'react';
import './SmartSearch.css';
import { formatCurrencyINR } from '../utils/formatters';
import { INDIA_FALLBACK_DESTINATIONS } from '../utils/tripData';

const unifiedFallbackResults = INDIA_FALLBACK_DESTINATIONS.slice(0, 6).map((item) => ({
  _id: item._id,
  type: 'Destination',
  title: item.name,
  location: item.country,
  price: item.price,
  rating: item.rating,
  duration: 2,
  image: item.image,
  tags: item.highlights || ['India', 'Explore']
}));

const SmartSearch = ({ onRequireAuth }) => {
  const [query, setQuery] = useState('');
  const [budget, setBudget] = useState(50000);
  const [minRating, setMinRating] = useState(0);
  const [maxDuration, setMaxDuration] = useState(15);
  const [sortBy, setSortBy] = useState('popularity');
  const [category, setCategory] = useState('All');
  const [userInterest, setUserInterest] = useState('');
  const [isListening, setIsListening] = useState(false);

  const toggleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search is not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Initial fetch to populate unified results
    fetchUnifiedData();
  }, []);

  const fetchUnifiedData = async (e) => {
    if(e) e.preventDefault();
    setLoading(true);
    try {
      // Promise.all to fetch destinations, hotels, and tours
      const [destRes, hotelsRes, toursRes] = await Promise.all([
        fetch('/api/destinations').catch(() => null),
        fetch('/api/hotels').catch(() => null),
        fetch('/api/tour-packages').catch(() => null)
      ]);

      const [destData, hotelsData, toursData] = await Promise.all([
        destRes?.ok ? destRes.json() : [],
        hotelsRes?.ok ? hotelsRes.json() : [],
        toursRes?.ok ? toursRes.json() : []
      ]);

      const unified = [];

      (destData || []).forEach(d => unified.push({
        _id: d._id, type: 'Destination', title: d.name, location: d.country || 'India', price: d.price || 12000, rating: d.rating || 4.2, duration: 1, image: d.image ? d.image : 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800', tags: ['Trending', d.name.toLowerCase().includes('beach') ? 'Beach' : 'Culture', 'India']
      }));

      (hotelsData || []).forEach(h => unified.push({
        _id: h._id, type: 'Hotel', title: h.name, location: h.location, price: h.pricePerNight, rating: h.rating || 4.5, duration: 1, image: h.image ? h.image : 'https://images.unsplash.com/photo-1542314831-c6a4d14d8c53?auto=format&fit=crop&w=800', tags: h.amenities ? [...h.amenities, 'Relaxation'] : ['Comfort']
      }));

      (toursData || []).forEach(t => unified.push({
        _id: t._id, type: 'Tour', title: t.title, location: 'Across India', price: t.price || 18000, rating: t.rating || 4.8, duration: t.durationDays, image: t.image ? t.image : 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800', tags: t.highlights ? [...t.highlights, 'Adventure'] : ['Adventure', 'Culture']
      }));

      // Apply initial fallback mock data if DB empty
      setResults(unified.length === 0 ? unifiedFallbackResults : unified);
    } catch (err) {
      console.error("Unified search failed", err);
      setResults(unifiedFallbackResults);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredResults = () => {
    let filtered = results;

    // Filter by Query (title or location)
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(q) || 
        item.location.toLowerCase().includes(q)
      );
    }

    // Filter by Budget
    filtered = filtered.filter(item => item.price <= budget);

    // Filter by Rating
    filtered = filtered.filter(item => item.rating >= minRating);

    // Filter by Duration
    filtered = filtered.filter(item => item.duration <= maxDuration);

    // Filter by Category
    if (category !== 'All') {
      filtered = filtered.filter(item => item.type === category);
    }

    // Filter by User Interest (AI Suggestion Mock)
    if (userInterest) {
      filtered = filtered.filter(item => {
        const itemText = (item.tags.join(' ') + ' ' + item.title + ' ' + item.location).toLowerCase();
        return itemText.includes(userInterest.toLowerCase());
      });
    }

    // Sorting
    switch(sortBy) {
      case 'price-asc': return filtered.sort((a,b) => a.price - b.price);
      case 'price-desc': return filtered.sort((a,b) => b.price - a.price);
      case 'rating': return filtered.sort((a,b) => b.rating - a.rating);
      case 'duration': return filtered.sort((a,b) => a.duration - b.duration);
      case 'popularity': default:
        return filtered.sort((a,b) => b.rating - a.rating); // mockup popularity via rating
    }
  };

  const finalResults = getFilteredResults();

  return (
    <section className="section-smart-search" id="smart-search">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">AI-Powered Engine</span>
          <h2 className="title-font">Smart Search & Filters</h2>
        </div>

        <div className="smart-search-layout">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar animate-fade-up">
            <h3 style={{color: '#fff', marginBottom: '1.5rem'}}>Optimize Trip</h3>
            
            <form onSubmit={fetchUnifiedData} className="filter-group">
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                Destination / Keyword
                <button 
                  type="button"
                  className={`voice-search-btn ${isListening ? 'listening' : ''}`}
                  onClick={toggleVoiceSearch}
                  title="Voice Search"
                >
                  {isListening ? '🛑' : '🎤'}
                </button>
              </label>
              <input 
                type="text" 
                placeholder={isListening ? "Listening..." : "Search India destinations"} 
                value={query} 
                onChange={e => setQuery(e.target.value)} 
                className="filter-input text-input" 
              />
            </form>

            <div className="filter-group">
              <label>Budget (Max {formatCurrencyINR(budget)})</label>
              <input type="range" min="1000" max="100000" step="1000" value={budget} onChange={e => setBudget(Number(e.target.value))} className="filter-input range-slider" />
            </div>

            <div className="filter-group">
              <label>Min Rating ({minRating}★)</label>
              <input type="range" min="0" max="5" step="0.5" value={minRating} onChange={e => setMinRating(Number(e.target.value))} className="filter-input range-slider" />
            </div>

            <div className="filter-group">
              <label>Max Duration: {maxDuration} Days</label>
              <input type="range" min="1" max="30" value={maxDuration} onChange={e => setMaxDuration(Number(e.target.value))} className="filter-input range-slider" />
            </div>

            <div className="filter-group">
              <label>Match My Vibe (AI Pattern)</label>
              <select value={userInterest} onChange={e => setUserInterest(e.target.value)} className="filter-input text-input" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>
                <option value="" style={{color: '#000'}}>Any Vibe</option>
                <option value="beach" style={{color: '#000'}}>🏖️ Beach & Relax</option>
                <option value="mountain" style={{color: '#000'}}>⛰️ Mountains & Skiing</option>
                <option value="city" style={{color: '#000'}}>🏙️ City Explorer</option>
                <option value="culture" style={{color: '#000'}}>🏛️ Culture & Heritage</option>
                <option value="adventure" style={{color: '#000'}}>🏕️ Wild Adventure</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Category</label>
              <div className="filter-pills">
                {['All', 'Destination', 'Hotel', 'Tour'].map(cat => (
                  <button key={cat} className={`pill-btn ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>{cat}</button>
                ))}
              </div>
            </div>

            <button className="btn-primary" style={{width: '100%', marginTop: '1rem'}} onClick={fetchUnifiedData}>Refresh Data</button>
          </aside>

          {/* Results Area */}
          <main className="search-results-area">
            <div className="results-header">
              <p style={{color: '#94A3B8'}}>{finalResults.length} experiences found</p>
              <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                <label style={{color: '#fff'}}>Sort by:</label>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-dropdown">
                  <option value="popularity">Popularity</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                  <option value="rating">Top Rated</option>
                  <option value="duration">Shortest Duration</option>
                </select>
              </div>
            </div>

            <div className="unified-grid">
              {loading ? (
                <p style={{color: '#fff', textAlign: 'center'}}>Aggregating travel data...</p>
              ) : finalResults.length === 0 ? (
                <div style={{textAlign: 'center', padding: '3rem', color: '#94A3B8'}}>
                  <h3>No matches found.</h3>
                  <p>Try adjusting your budget or rating filters.</p>
                </div>
              ) : (
                finalResults.map((item, id) => (
                  <div key={`${item.type}-${item._id}-${id}`} className="unified-card animate-fade-up">
                    {item.rating >= 4.7 && <div style={{position: 'absolute', top: '-10px', right: '-10px', background: '#EF4444', color: '#fff', padding: '0.3rem 0.8rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 'bold', zIndex: 10, boxShadow: '0 4px 10px rgba(239,68,68,0.4)', border: '2px solid #0F172A'}}>🔥 Trending</div>}
                    <div className="card-badge">{item.type}</div>
                    <img src={item.image} alt={item.title} className="unified-image" />
                    <div className="unified-info">
                      <h4>{item.title}</h4>
                      <p className="unified-location">{item.location}</p>
                      
                      <div className="unified-stats">
                        <span className="stat"><span style={{color: '#FBBF24'}}>★</span> {item.rating}</span>
                        {item.type === 'Tour' && <span className="stat">⏳ {item.duration} Days</span>}
                      </div>

                      <div className="unified-tags">
                        {item.tags.slice(0, 2).map((tag, i) => <span key={i} className="small-tag">{tag}</span>)}
                      </div>

                      <div className="unified-footer">
                        <span className="unified-price">{formatCurrencyINR(item.price)}</span>
                        <a href={`#${item.type.toLowerCase()}s`} className="btn-unified-book">Explore</a>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default SmartSearch;

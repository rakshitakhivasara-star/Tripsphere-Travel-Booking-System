import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapSection.css';

// Fix default icon paths broken by Vite bundling
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

/* Custom coloured icons */
const makeIcon = (color) => new L.DivIcon({
  className: '',
  html: `<div style="
    width:28px;height:28px;border-radius:50% 50% 50% 0;
    background:${color};border:3px solid #fff;
    transform:rotate(-45deg);box-shadow:0 3px 10px rgba(0,0,0,0.4);
  "></div>`,
  iconSize:   [28, 28],
  iconAnchor: [14, 28],
  popupAnchor:[0, -30],
});

const ICONS = {
  Hotel:       makeIcon('#0ea5e9'),
  Attraction:  makeIcon('#10b981'),
  Destination: makeIcon('#f59e0b'),
  user:        makeIcon('#ef4444'),
};

// ── Static data pool (real coordinates) ─────────────────────────────────────
const ALL_LOCATIONS = [
  { id:'h1', type:'Hotel', name:'Marine Drive Residency', lat:18.943, lng:72.8238, country:'Maharashtra', rating:4.7, description:'City stay near Mumbai\'s iconic waterfront.' },
  { id:'h2', type:'Hotel', name:'Himalayan Cedar Lodge', lat:32.2396, lng:77.1887, country:'Himachal Pradesh', rating:4.8, description:'Mountain retreat with valley views in Manali.' },
  { id:'h3', type:'Hotel', name:'Malabar Coast Retreat', lat:8.4004, lng:76.9784, country:'Kerala', rating:4.8, description:'Premium beachside stay in Kovalam.' },
  { id:'a1', type:'Attraction', name:'Amber Fort', lat:26.9855, lng:75.8513, country:'Rajasthan', rating:4.8, description:'Historic hill fort overlooking Jaipur.' },
  { id:'a2', type:'Attraction', name:'Gateway of India', lat:18.922, lng:72.8347, country:'Maharashtra', rating:4.7, description:'Mumbai\'s famous waterfront landmark.' },
  { id:'a3', type:'Attraction', name:'Dal Lake', lat:34.1204, lng:74.876, country:'Jammu and Kashmir', rating:4.9, description:'Serene lake known for houseboats and mountain views.' },
  { id:'d1', type:'Destination', name:'Jaipur Old City', lat:26.9239, lng:75.8267, country:'Rajasthan', rating:4.8, description:'Pink City streets filled with heritage and bazaars.' },
  { id:'d2', type:'Destination', name:'Alleppey Backwaters', lat:9.4981, lng:76.3388, country:'Kerala', rating:4.9, description:'Relaxed waterways, houseboats, and village life.' },
  { id:'d3', type:'Destination', name:'Goa Coastline', lat:15.2993, lng:74.124, country:'Goa', rating:4.7, description:'Popular beaches, food, and sunset spots.' },
];

const VIBES = ['All', 'Hotel', 'Attraction', 'Destination'];
const COUNTRIES = ['All', 'Rajasthan', 'Maharashtra', 'Kerala', 'Goa', 'Himachal Pradesh', 'Jammu and Kashmir'];

/* Helper – fly the map to a location */
const FlyTo = ({ target }) => {
  const map = useMap();
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], 13, { duration: 1.2 });
  }, [target, map]);
  return null;
};

// ── Component ────────────────────────────────────────────────────────────────
const MapSection = () => {
  const [query,       setQuery]       = useState('');
  const [vibe,        setVibe]        = useState('All');
  const [country,     setCountry]     = useState('All');
  const [selected,    setSelected]    = useState(null);   // location card
  const [flyTarget,   setFlyTarget]   = useState(null);
  const [routeFrom,   setRouteFrom]   = useState(null);
  const [routeTo,     setRouteTo]     = useState(null);
  const [routeLine,   setRouteLine]   = useState(null);

  // Filter sidebar list
  const filtered = ALL_LOCATIONS.filter(loc => {
    const matchQ = !query || loc.name.toLowerCase().includes(query.toLowerCase()) || loc.country.toLowerCase().includes(query.toLowerCase());
    const matchV = vibe === 'All' || loc.type === vibe;
    const matchC = country === 'All' || loc.country === country;
    return matchQ && matchV && matchC;
  });

  const handleSelect = (loc) => {
    setSelected(loc);
    setFlyTarget(loc);
  };

  const handlePlanRoute = (loc) => {
    if (!routeFrom) {
      setRouteFrom(loc);
      setRouteTo(null);
      setRouteLine(null);
    } else if (!routeTo) {
      setRouteTo(loc);
      setRouteLine([[routeFrom.lat, routeFrom.lng], [loc.lat, loc.lng]]);
    } else {
      // Reset
      setRouteFrom(loc);
      setRouteTo(null);
      setRouteLine(null);
    }
  };

  const routeDistance = routeLine
    ? (L.latLng(routeLine[0]).distanceTo(L.latLng(routeLine[1])) / 1000).toFixed(1)
    : null;

  return (
    <section className="section-map" id="map">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">Explore India</span>
          <h2 className="title-font">Interactive Travel Map 🗺️</h2>
          <p style={{ color:'#94A3B8', marginTop:'0.5rem' }}>
            Discover hotels, attractions &amp; destinations — tap any pin to explore, or plan a route.
          </p>
        </div>

        <div className="map-layout">
          {/* ── Sidebar ── */}
          <aside className="map-sidebar">
            <h3>🔍 Explore Places</h3>

            <input
              className="map-search-input"
              placeholder="Search location or country…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />

            {/* Country filter */}
            <select
              value={country}
              onChange={e => setCountry(e.target.value)}
              className="map-search-input"
              style={{ cursor: 'pointer' }}
            >
              {COUNTRIES.map(c => <option key={c} value={c} style={{ color: '#000' }}>{c === 'All' ? '🌍 All Countries' : c}</option>)}
            </select>

            {/* Type chips */}
            <div className="vibe-chips">
              {VIBES.map(v => (
                <button key={v} className={`vibe-chip ${vibe === v ? 'active' : ''}`} onClick={() => setVibe(v)}>
                  {{ All:'🌐', Hotel:'🏨', Attraction:'📍', Destination:'✈️' }[v]} {v}
                </button>
              ))}
            </div>

            {/* Route planner hint */}
            <div style={{ background:'rgba(14,165,233,0.08)', border:'1px solid rgba(14,165,233,0.2)', borderRadius:'10px', padding:'0.8rem', fontSize:'0.82rem', color:'#94A3B8' }}>
              <strong style={{ color:'var(--primary)' }}>📐 Route Planner:</strong><br/>
              Click <em>"Set A"</em> on a pin popup then <em>"Set B"</em> on another to draw a route.
            </div>

            {/* Location list */}
            <div className="map-location-list">
              {filtered.length === 0 && (
                <p style={{ color:'#64748B', textAlign:'center', fontSize:'0.9rem' }}>No places match your filter.</p>
              )}
              {filtered.map(loc => (
                <div
                  key={loc.id}
                  className={`map-location-card ${selected?.id === loc.id ? 'active' : ''}`}
                  onClick={() => handleSelect(loc)}
                >
                  <h4>{loc.name}</h4>
                  <p>{loc.description}</p>
                  <div className="map-card-footer">
                    <span className="map-card-type">{loc.type}</span>
                    <span className="map-card-rating">★ {loc.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* ── Map Panel ── */}
          <div className="map-panel">
            <MapContainer
              center={[22.5937, 78.9629]}
              zoom={5}
              style={{ height: '100%', width: '100%' }}
              zoomControl={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Fly animation */}
              {flyTarget && <FlyTo target={flyTarget} />}

              {/* Draw route line */}
              {routeLine && (
                <Polyline
                  positions={routeLine}
                  pathOptions={{ color: '#0ea5e9', weight: 4, dashArray: '10 6', opacity: 0.9 }}
                />
              )}

              {/* Markers */}
              {ALL_LOCATIONS.map(loc => (
                <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={ICONS[loc.type]}>
                  <Popup>
                    <div style={{ minWidth: '180px' }}>
                      <strong style={{ fontSize:'1rem' }}>{loc.name}</strong>
                      <p style={{ color:'#555', margin:'0.3rem 0', fontSize:'0.85rem' }}>{loc.description}</p>
                      <p style={{ margin:'0 0 0.5rem', color:'#777', fontSize:'0.8rem' }}>
                        📍 {loc.country} &nbsp;|&nbsp; ★ {loc.rating}
                      </p>
                      <div style={{ display:'flex', gap:'0.4rem', flexWrap:'wrap' }}>
                        <button
                          onClick={() => handlePlanRoute(loc)}
                          style={{ flex:1, padding:'0.4rem 0.6rem', background:'#0ea5e9', color:'#fff', border:'none', borderRadius:'6px', cursor:'pointer', fontSize:'0.8rem' }}
                        >
                          {!routeFrom ? '📍 Set A' : !routeTo ? '🏁 Set B' : '🔄 Reset'}
                        </button>
                        <button
                          onClick={() => handleSelect(loc)}
                          style={{ flex:1, padding:'0.4rem 0.6rem', background:'#10b981', color:'#fff', border:'none', borderRadius:'6px', cursor:'pointer', fontSize:'0.8rem' }}
                        >
                          🔍 Focus
                        </button>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>

            {/* Route distance badge */}
            {routeLine && (
              <div className="route-info-box">
                <h4>📐 Route Planned</h4>
                <p><strong>From:</strong> {routeFrom?.name}</p>
                <p><strong>To:</strong> {routeTo?.name}</p>
                <p><strong>Distance:</strong> ~{routeDistance} km</p>
                <button
                  onClick={() => { setRouteFrom(null); setRouteTo(null); setRouteLine(null); }}
                  style={{ marginTop:'0.6rem', background:'#ef4444', color:'#fff', border:'none', borderRadius:'6px', padding:'0.3rem 0.8rem', cursor:'pointer', fontSize:'0.8rem' }}
                >
                  ✕ Clear Route
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;

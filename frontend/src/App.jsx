import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SmartSearch from './components/SmartSearch';
import FlightSearch from './components/FlightSearch';
import DestinationCard from './components/DestinationCardFixed';
import TourPackageSection from './components/TourPackageSection';
import HotelSection from './components/HotelSection';
import GuideSection from './components/GuideSection';
import TransportSection from './components/TransportSection';
import MapSection from './components/MapSection';
import AuthModal from './components/AuthModal';
import PaymentModal from './components/PaymentModal';
import ProfileModal from './components/ProfileModal';
import AdminPanel from './components/AdminPanel';
import Chatbot from './components/Chatbot';
import BlogSection from './components/BlogSection';
import './App.css';
import { INDIA_FALLBACK_DESTINATIONS, INDIA_DESTINATION_COUNT } from './utils/tripData';

function App() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Cross-cutting Payment State
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [paymentData, setPaymentData] = useState(null); // { amount, description, onSuccess }

  // Profile & Admin State
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser && storedUser !== 'undefined') {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        // Corrupted storage - clear it
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }

    const fetchDestinations = async () => {
      try {
        const response = await fetch('/api/destinations');
        const data = await response.json();
        if (Array.isArray(data) && data.length >= 15) {
          setDestinations(data.slice(0, 18));
        } else {
          setDestinations(INDIA_FALLBACK_DESTINATIONS);
        }
      } catch (err) {
        console.error("Error fetching destinations:", err);
        setDestinations(INDIA_FALLBACK_DESTINATIONS);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  const initPayment = (amount, description, onSuccess) => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    setPaymentData({ amount, description, onSuccess });
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = (transactionDetails) => {
    setIsPaymentOpen(false);
    if (paymentData && paymentData.onSuccess) {
      paymentData.onSuccess(transactionDetails);
    }
    setPaymentData(null);
  };

  return (
    <div className="app-container">
      <Navbar
        user={user}
        onLoginClick={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onProfileClick={() => setIsProfileOpen(true)}
        onAdminClick={() => setIsAdminOpen(true)}
      />
      <Hero />

      <SmartSearch />

      <FlightSearch user={user} onRequireAuth={() => setIsAuthOpen(true)} onInitPayment={initPayment} />

      <HotelSection user={user} onRequireAuth={() => setIsAuthOpen(true)} onInitPayment={initPayment} />

      <section className="section-destinations" id="destinations">
        <div className="container">
          <div className="section-header text-center">
            <span className="subtitle">{INDIA_DESTINATION_COUNT} Featured India Destinations</span>
            <h2 className="title-font">Explore Clickable Destinations Across<br />India</h2>
          </div>

          <div className="destinations-grid">
            {loading ? (
              <p style={{ textAlign: 'center', color: '#fff', gridColumn: '1 / -1' }}>Loading destinations...</p>
            ) : destinations.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#94A3B8', gridColumn: '1 / -1' }}>No destinations found. Please seed the database.</p>
            ) : (
              destinations.map((dest, index) => (
                <DestinationCard
                  key={dest._id || index}
                  title={dest.name || 'Unknown'}
                  location={dest.country || 'Unknown'}
                  image={dest.image}
                  fallbackColor={dest.fallbackColor}
                  description={dest.quickInfo || dest.description}
                  price={dest.price || 450}
                  rating={dest.rating || 4.8}
                  delay={index + 1}
                  onClick={() => setSelectedDestination(dest)}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {selectedDestination && (
        <div className="modal-overlay destination-modal-overlay" onClick={() => setSelectedDestination(null)}>
          <div className="destination-modal" onClick={(event) => event.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedDestination(null)}>x</button>
            <img
              src={selectedDestination.image}
              alt={selectedDestination.name}
              className="destination-modal-image"
            />
            <div className="destination-modal-content">
              <span className="subtitle">Destination Details</span>
              <h2 className="title-font">{selectedDestination.name}</h2>
              <p className="destination-modal-location">{selectedDestination.country}</p>
              <p className="destination-modal-description">
                {selectedDestination.description || selectedDestination.quickInfo}
              </p>

              <div className="destination-modal-meta">
                <div>
                  <strong>Best Time</strong>
                  <p>{selectedDestination.bestTime || 'October to March'}</p>
                </div>
                <div>
                  <strong>Starting From</strong>
                  <p>Rs. {Number(selectedDestination.price || 0).toLocaleString('en-IN')} / person</p>
                </div>
                <div>
                  <strong>Rating</strong>
                  <p>{selectedDestination.rating || 4.8} / 5</p>
                </div>
              </div>

              <div className="destination-modal-highlights">
                <strong>Top Highlights</strong>
                <div className="destination-chip-row">
                  {(selectedDestination.highlights || []).map((highlight) => (
                    <span key={highlight} className="destination-chip">{highlight}</span>
                  ))}
                </div>
              </div>

              <div className="destination-modal-actions">
                <a
                  href="#map"
                  className="btn-primary"
                  onClick={() => setSelectedDestination(null)}
                >
                  View on Map
                </a>
                <button className="btn-secondary destination-close-btn" onClick={() => setSelectedDestination(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <TourPackageSection user={user} onRequireAuth={() => setIsAuthOpen(true)} onInitPayment={initPayment} />

      <TransportSection user={user} onRequireAuth={() => setIsAuthOpen(true)} onInitPayment={initPayment} />

      <GuideSection user={user} onRequireAuth={() => setIsAuthOpen(true)} onInitPayment={initPayment} />

      <BlogSection />

      <MapSection />

      <footer className="footer">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} TripSphere - Advanced Agentic UI.</p>
        </div>
      </footer>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(userData) => setUser(userData)}
      />

      <PaymentModal
        isOpen={isPaymentOpen}
        paymentData={paymentData}
        user={user}
        onClose={() => setIsPaymentOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
      />

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        user={user}
      />

      {/* Global AI Assistant */}
      <Chatbot />
    </div>
  );
}

export default App;

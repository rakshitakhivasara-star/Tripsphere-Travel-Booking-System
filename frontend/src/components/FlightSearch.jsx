import { useState, useEffect } from 'react';
import './FlightSearch.css';
import { formatCurrencyINR } from '../utils/formatters';

const FlightSearch = ({ user, onRequireAuth, onInitPayment }) => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter states
  const [maxPrice, setMaxPrice] = useState(25000);
  const [selectedAirline, setSelectedAirline] = useState('');
  const [selectedTiming, setSelectedTiming] = useState('');

  // Booking states
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [ticketRes, setTicketRes] = useState(null);

  // Simple hardcoded 60 seat map strings '1A' to '10F'
  const generateSeats = () => {
    const seats = [];
    for (let i = 1; i <= 10; i++) {
      ['A', 'B', 'C', 'D', 'E', 'F'].forEach(l => seats.push(`${i}${l}`));
    }
    return seats;
  };
  const allSeats = generateSeats();

  // Load initial dummy flights if search is empty
  useEffect(() => {
    handleSearch(new Event('init'));
  }, []);

  const handleSearch = async (e) => {
    if (e.preventDefault) e.preventDefault();
    setLoading(true); setError(null);
    try {
      // Build query string
      const params = new URLSearchParams();
      if (source) params.append('source', source);
      if (destination) params.append('destination', destination);
      if (date) params.append('date', date);

      const res = await fetch(`/api/flights/search?${params.toString()}`);
      if (!res.ok) throw new Error('Search failed');
      const data = await res.json();
      setFlights(data);
      if (data && data.length > 0) {
        const highestPrice = Math.max(...data.map(f => f.price));
        setMaxPrice(highestPrice > 0 ? highestPrice : 25000);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const uniqueAirlines = [...new Set(flights.map(f => f.airline))];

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
      alert("Price drop alert configured! We will notify you if fares drop for this route.");
    } catch (e) {
      console.error(e);
    }
  };

  const filteredFlights = flights.filter(flight => {
    if (flight.price > maxPrice) return false;
    if (selectedAirline && flight.airline !== selectedAirline) return false;
    if (selectedTiming) {
      const hour = new Date(flight.departureTime).getHours();
      if (selectedTiming === 'morning' && (hour < 6 || hour >= 12)) return false;
      if (selectedTiming === 'afternoon' && (hour < 12 || hour >= 18)) return false;
      if (selectedTiming === 'evening' && (hour < 18 || hour >= 24)) return false;
      if (selectedTiming === 'night' && (hour >= 6)) return false;
    }
    return true;
  });

  const openBookingModal = (flight) => {
    if (!user) {
      onRequireAuth();
      return;
    }
    setSelectedFlight(flight);
    setSelectedSeat('');
    setTicketRes(null);
    setError(null);
  };

  const handleBookTicket = async () => {
    if (!selectedSeat) {
      setError('Please select a seat first.');
      return;
    }
    
    onInitPayment(
      selectedFlight.price,
      `Flight Ticket: ${selectedFlight.source} to ${selectedFlight.destination} (Seat ${selectedSeat})`,
      async (txDetails) => {
        setBookingLoading(true); setError(null);

        try {
          const res = await fetch('/api/tickets/book', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
              flightId: selectedFlight._id,
              seatNumber: selectedSeat,
              transactionId: txDetails.transactionId
            })
          });

          const data = await res.json();
          if (!res.ok) throw new Error(data.message || 'Booking failed');

          setTicketRes(data.ticket); // Show e-ticket
        } catch (err) {
          setError(err.message);
        } finally {
          setBookingLoading(false);
        }
      }
    );
  };

  return (
    <section className="section-flights" id="flights">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">Real-time Fares</span>
          <h2 className="title-font">Search & Book Flights</h2>
        </div>

        <form onSubmit={handleSearch} className="flight-search-bar">
          <div className="flight-input">
            <label>From</label>
            <input type="text" placeholder="e.g. Delhi" value={source} onChange={e => setSource(e.target.value)} />
          </div>
          <div className="flight-input">
            <label>To</label>
            <input type="text" placeholder="e.g. Mumbai" value={destination} onChange={e => setDestination(e.target.value)} />
          </div>
          <div className="flight-input">
            <label>Departure</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', marginLeft: 'auto' }}>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Searching...' : 'Search Flights'}
            </button>
            {flights.length > 0 && (
              <button type="button" onClick={handlePriceAlert} className="btn-alert" style={{ background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '50px', padding: '0 1.5rem', cursor: 'pointer', fontWeight: 600 }}>
                🔔 Watch Prices
              </button>
            )}
          </div>
        </form>

        {/* Filters */}
        {flights.length > 0 && (
          <div className="flight-filters">
            <div className="filter-group">
              <label>Max Price: {formatCurrencyINR(maxPrice)}</label>
              <input 
                type="range" 
                min="0" 
                max={Math.max(25000, ...flights.map(f => f.price))} 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))} 
              />
            </div>
            <div className="filter-group">
              <label>Airline:</label>
              <select value={selectedAirline} onChange={(e) => setSelectedAirline(e.target.value)}>
                <option value="">All Airlines</option>
                {uniqueAirlines.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label>Timing:</label>
              <select value={selectedTiming} onChange={(e) => setSelectedTiming(e.target.value)}>
                <option value="">Any Time</option>
                <option value="morning">Morning (6 AM - 12 PM)</option>
                <option value="afternoon">Afternoon (12 PM - 6 PM)</option>
                <option value="evening">Evening (6 PM - 12 AM)</option>
                <option value="night">Night (12 AM - 6 AM)</option>
              </select>
            </div>
          </div>
        )}

        <div className="flight-results">
          {error && !selectedFlight && <div className="error-box">{error}</div>}
          
          {flights.length === 0 && !loading && (
            <p className="no-flights">No flights found for this route/date.</p>
          )}

          {filteredFlights.length === 0 && flights.length > 0 && !loading && !error && (
            <p className="no-flights">No flights match your filters.</p>
          )}

          {filteredFlights.map(flight => (
            <div key={flight._id} className="flight-card">
              <div className="flight-info-main">
                <div className="airline-badge">{flight.airline} ({flight.flightNumber})</div>
                <div className="flight-times">
                  <div className="time-block">
                    <h4>{new Date(flight.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</h4>
                    <p>{flight.source}</p>
                  </div>
                  <div className="flight-duration">
                    <span>------- ✈ -------</span>
                  </div>
                  <div className="time-block">
                    <h4>{new Date(flight.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</h4>
                    <p>{flight.destination}</p>
                  </div>
                </div>
              </div>
              <div className="flight-book-action">
                <h3 className="flight-price">{formatCurrencyINR(flight.price)}</h3>
                <button onClick={() => openBookingModal(flight)} className="btn-select-flight">
                   Select Seat <br/> & Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking / Seat Selection Modal */}
      {selectedFlight && (
        <div className="modal-overlay">
          <div className="flight-modal">
            <button className="close-modal" onClick={() => { setSelectedFlight(null); setTicketRes(null); }}>×</button>
            
            {!ticketRes ? (
              <>
                <h3 className="title-font">Select your seat</h3>
                <p>Flight {selectedFlight.flightNumber} | {selectedFlight.source} to {selectedFlight.destination}</p>
                {error && <div className="error-box">{error}</div>}

                <div className="seat-map">
                  {allSeats.map(seat => {
                    const isBooked = (selectedFlight.bookedSeats || []).includes(seat);
                    const isSelected = selectedSeat === seat;
                    return (
                      <button 
                        key={seat}
                        className={`seat-btn ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
                        onClick={() => !isBooked && setSelectedSeat(seat)}
                        disabled={isBooked}
                      >
                        {seat}
                      </button>
                    );
                  })}
                </div>
                
                <div className="booking-summary">
                  <p>Total Fare: <strong>{formatCurrencyINR(selectedFlight.price)}</strong></p>
                  <button onClick={handleBookTicket} className="btn-primary" disabled={!selectedSeat || bookingLoading}>
                    {bookingLoading ? 'Processing...' : `Pay & Book ${selectedSeat}`}
                  </button>
                </div>
              </>
            ) : (
              // E-Ticket UI
              <div className="eticket-container">
                <h2 className="title-font text-primary">Boarding Pass</h2>
                <div className="eticket-details">
                  <p><strong>Passenger:</strong> {user?.name}</p>
                  <p><strong>Ticket #:</strong> {ticketRes.ticketNumber}</p>
                  <p><strong>Flight:</strong> {ticketRes.flight.flightNumber} ({ticketRes.flight.airline})</p>
                  <p><strong>Route:</strong> {ticketRes.flight.source} ➔ {ticketRes.flight.destination}</p>
                  <p><strong>Seat:</strong> {ticketRes.seatNumber}</p>
                  <p><strong>Total Paid:</strong> {formatCurrencyINR(ticketRes.totalFare)}</p>
                  <div className="barcode">|||| |||| | | |||| ||</div>
                </div>
                <button className="btn-select-flight" onClick={() => { setSelectedFlight(null); setTicketRes(null); handleSearch(new Event('refresh')); }}>Close & Home</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default FlightSearch;

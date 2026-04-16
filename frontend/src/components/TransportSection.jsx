import { useState } from 'react';
import './TransportSection.css';
import { formatCurrencyINR } from '../utils/formatters';

const TransportSection = ({ user, onRequireAuth, onInitPayment }) => {
  const [activeTab, setActiveTab] = useState('cab'); // 'cab', 'transit', 'rental'
  
  // Cab States
  const [cabData, setCabData] = useState({ pickup: '', dropoff: '', time: '', type: 'Sedan' });
  
  // Transit States
  const [transitData, setTransitData] = useState({ mode: 'Train', source: '', destination: '', date: '' });
  const [transitResults, setTransitResults] = useState([]);
  
  // Rental States
  const [rentalData, setRentalData] = useState({ city: '', pickupDate: '', dropoffDate: '', carType: 'SUV' });

  const handleCabBook = (e) => {
    e.preventDefault();
    if (!user) { if (onRequireAuth) onRequireAuth(); return; }
    
    // In a real app, we'd fetch actual cab rates from backend. 
    // For now, we use the input to "simulate" a booking that eventually goes to a generic tracker.
    const estPrice = cabData.type === 'Mini' ? 180 : cabData.type === 'Sedan' ? 260 : cabData.type === 'SUV' ? 420 : 900;
    
    onInitPayment(
      estPrice,
      `Cab Ride: ${cabData.pickup} to ${cabData.dropoff} at ${cabData.time}`,
      async (tx) => {
        try {
          await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
            body: JSON.stringify({
              userId: user._id,
              bookingType: 'transport',
              details: `Cab: ${cabData.pickup} to ${cabData.dropoff}`,
              totalPrice: estPrice,
              transactionId: tx.transactionId
            })
          });
          alert(`Cab Confirmed!\nA ${cabData.type} will pick you up at ${cabData.pickup}.\nTxn ID: ${tx.transactionId}`);
          setCabData({ pickup: '', dropoff: '', time: '', type: 'Sedan' });
        } catch(e) {}
      }
    );
  };

  const handleTransitSearch = async (e) => {
    e.preventDefault();
    if (!transitData.source || !transitData.destination) return;
    
    try {
      const res = await fetch(`/api/transports?type=${transitData.mode}&source=${transitData.source}&destination=${transitData.destination}`);
      const data = await res.json();
      if (data.length > 0) {
        setTransitResults(data);
      } else {
        // Mock fallback if nothing found in DB
        setTransitResults([
          { _id: 'm1', name: 'Express Special', departureTime: '09:00 AM', arrivalTime: '01:00 PM', price: 1200, availableSeats: 10 }
        ]);
      }
    } catch(err) {
      console.error(err);
    }
  };

  const handleTransitBook = (ticket) => {
    if (!user) { if (onRequireAuth) onRequireAuth(); return; }
    onInitPayment(
      ticket.price,
      `${transitData.mode} Ticket: ${transitData.source} to ${transitData.destination} (${ticket.name})`,
      async (tx) => {
        try {
          await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: user._id,
              bookingType: 'transport',
              details: `${transitData.mode}: ${ticket.name}`,
              totalPrice: ticket.price,
              transactionId: tx.transactionId
            })
          });
          alert(`Ticket Confirmed for ${ticket.name}!\nTxn ID: ${tx.transactionId}`);
          setTransitResults([]);
        } catch(e) {}
      }
    );
  };

  const handleRentalBook = (e) => {
    e.preventDefault();
    if (!user) { if (onRequireAuth) onRequireAuth(); return; }
    const pricePerDay = rentalData.carType === 'Hatchback' ? 2400 : rentalData.carType === 'Sedan' ? 3200 : rentalData.carType === 'SUV' ? 4500 : 7500;
    const estTotal = pricePerDay * 2; 

    onInitPayment(
      estTotal,
      `${rentalData.carType} Rental in ${rentalData.city}`,
      (tx) => {
        alert(`${rentalData.carType} Rental Confirmed in ${rentalData.city}!\nTxn ID: ${tx.transactionId}`);
        setRentalData({ city: '', pickupDate: '', dropoffDate: '', carType: 'SUV' });
      }
    );
  };

  return (
    <section className="section-transport" id="transport">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">Seamless Movement</span>
          <h2 className="title-font">Transport & Rentals</h2>
        </div>

        <div className="transport-tabs">
          <button className={`tab-btn ${activeTab === 'cab' ? 'active' : ''}`} onClick={() => setActiveTab('cab')}>Cab Booking</button>
          <button className={`tab-btn ${activeTab === 'transit' ? 'active' : ''}`} onClick={() => { setActiveTab('transit'); setTransitResults([]); }}>Bus & Train</button>
          <button className={`tab-btn ${activeTab === 'rental' ? 'active' : ''}`} onClick={() => setActiveTab('rental')}>Car Rentals</button>
        </div>

        <div className="transport-content">
          
          {/* Cab Booking */}
          {activeTab === 'cab' && (
            <div className="transport-panel animate-fade-up">
              <h3 className="panel-title">Book a Local Ride</h3>
              <form className="transport-form" onSubmit={handleCabBook}>
                <div className="form-row">
                  <div className="input-group">
                    <label>Pickup Location</label>
                    <input type="text" required placeholder="Current Location" value={cabData.pickup} onChange={e => setCabData({...cabData, pickup: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Drop-off Location</label>
                    <input type="text" required placeholder="Where to?" value={cabData.dropoff} onChange={e => setCabData({...cabData, dropoff: e.target.value})} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="input-group">
                    <label>Pickup Time</label>
                    <input type="time" required value={cabData.time} onChange={e => setCabData({...cabData, time: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Ride Type</label>
                    <select value={cabData.type} onChange={e => setCabData({...cabData, type: e.target.value})}>
                      <option value="Mini">Mini (1-3 pax) - Rs. 14/km</option>
                      <option value="Sedan">Sedan (1-4 pax) - Rs. 18/km</option>
                      <option value="SUV">SUV (1-6 pax) - Rs. 24/km</option>
                      <option value="Luxury">Luxury - Rs. 45/km</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn-primary form-submit">Find Driver & Book</button>
              </form>
            </div>
          )}

          {/* Transit Booking (Bus/Train) */}
          {activeTab === 'transit' && (
            <div className="transport-panel animate-fade-up">
              <h3 className="panel-title">Intercity Bus & Train Tickets</h3>
              
              <div className="transit-modes">
                <label className="radio-label">
                  <input type="radio" name="transitMode" checked={transitData.mode === 'Train'} onChange={() => { setTransitData({...transitData, mode: 'Train'}); setTransitResults([]); }} /> Train
                </label>
                <label className="radio-label">
                  <input type="radio" name="transitMode" checked={transitData.mode === 'Bus'} onChange={() => { setTransitData({...transitData, mode: 'Bus'}); setTransitResults([]); }} /> Bus
                </label>
              </div>

              <form className="transport-form transit-row" onSubmit={handleTransitSearch}>
                <input type="text" required placeholder="From Station/City" value={transitData.source} onChange={e => setTransitData({...transitData, source: e.target.value})} />
                <span className="exchange-icon">⇌</span>
                <input type="text" required placeholder="To Station/City" value={transitData.destination} onChange={e => setTransitData({...transitData, destination: e.target.value})} />
                <input type="date" required value={transitData.date} onChange={e => setTransitData({...transitData, date: e.target.value})} />
                <button type="submit" className="btn-primary">Search</button>
              </form>

              {transitResults.length > 0 && (
                <div className="transit-results">
                  {transitResults.map(ticket => (
                    <div key={ticket.id} className="transit-card">
                      <div className="transit-info">
                        <h4>{ticket.name}</h4>
                        <p>{ticket.availableSeats} Seats Available</p>
                      </div>
                      <div className="transit-timings">
                        <div>
                          <h5>{ticket.departureTime || ticket.departure}</h5>
                          <span>{transitData.source}</span>
                        </div>
                        <div className="line-connector">⟶</div>
                        <div>
                          <h5>{ticket.arrivalTime || ticket.arrival}</h5>
                          <span>{transitData.destination}</span>
                        </div>
                      </div>
                      <div className="transit-price">
                        <h3>{formatCurrencyINR(ticket.price)}</h3>
                        <button className="btn-book-sm" onClick={() => handleTransitBook(ticket)}>Book Now</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Car Rentals */}
          {activeTab === 'rental' && (
            <div className="transport-panel animate-fade-up">
              <h3 className="panel-title">Self-Drive Car Rentals</h3>
              <form className="transport-form" onSubmit={handleRentalBook}>
                <div className="form-row">
                  <div className="input-group">
                    <label>Rental City</label>
                    <input type="text" required placeholder="City name" value={rentalData.city} onChange={e => setRentalData({...rentalData, city: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Car Class</label>
                    <select value={rentalData.carType} onChange={e => setRentalData({...rentalData, carType: e.target.value})}>
                      <option value="Hatchback">Hatchback (Rs. 2,400/day)</option>
                      <option value="Sedan">Sedan (Rs. 3,200/day)</option>
                      <option value="SUV">SUV (Rs. 4,500/day)</option>
                      <option value="Convertible">Luxury (Rs. 7,500/day)</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="input-group">
                    <label>Pick-up Date</label>
                    <input type="date" required value={rentalData.pickupDate} onChange={e => setRentalData({...rentalData, pickupDate: e.target.value})} />
                  </div>
                  <div className="input-group">
                    <label>Drop-off Date</label>
                    <input type="date" required value={rentalData.dropoffDate} onChange={e => setRentalData({...rentalData, dropoffDate: e.target.value})} />
                  </div>
                </div>
                <button type="submit" className="btn-primary form-submit">Check Availability & Reserve</button>
              </form>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default TransportSection;

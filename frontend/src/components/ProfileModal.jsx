import { useState, useEffect } from 'react';
import './ProfileModal.css';
import { formatCurrencyINR } from '../utils/formatters';

const ProfileModal = ({ isOpen, onClose, user }) => {
  const [activeTab, setActiveTab] = useState('flights'); // 'flights' or 'hotels'
  const [tickets, setTickets] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && user) {
      fetchHistory();
    }
  }, [isOpen, user, activeTab]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${localStorage.getItem('token')}` };
      
      if (activeTab === 'flights') {
        const res = await fetch('/api/tickets/my-tickets', { headers });
        const data = await res.json();
        if (res.ok) setTickets(data);
      } else {
        const res = await fetch('/api/bookings/my-bookings', { headers });
        const data = await res.json();
        if (res.ok) setBookings(data);
      }
    } catch (err) {
      console.error("Error fetching history", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelFlight = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this flight ticket?")) return;
    try {
      const res = await fetch(`/api/tickets/${id}/cancel`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        alert("Flight ticket cancelled successfully.");
        fetchHistory();
      } else {
        const data = await res.json();
        alert(data.message || "Failed to cancel.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSetReminder = async () => {
    try {
      await fetch('/api/notifications/simulate-travel-reminder', { 
        method: 'POST', 
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } 
      });
      alert("Travel reminder activated! You will receive push notifications & emails 24h prior to departure.");
    } catch(e) {
      console.error(e);
    }
  };

  const handleRescheduleFlight = async (ticket) => {
    const newSeat = window.prompt("Flight Reschedule\nEnter your new desired seat number (e.g., 5A, 12F):", ticket.seatNumber);
    if (!newSeat || newSeat === ticket.seatNumber) return;
    try {
      const res = await fetch(`/api/tickets/${ticket._id}/reschedule`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify({ seatNumber: newSeat.toUpperCase() })
      });
      if (res.ok) {
        alert("Seat changed successfully.");
        fetchHistory();
      } else {
        const data = await res.json();
        alert(data.message || "Failed to change seat.");
      }
    } catch(err) {
      console.error(err);
    }
  };

  const handleRescheduleBooking = async (booking) => {
    const newCheckIn = window.prompt("Hotel Reschedule\nEnter your new Check-In Date (YYYY-MM-DD):", booking.checkIn || '');
    if (!newCheckIn) return;
    const newCheckOut = window.prompt("Enter your new Check-Out Date (YYYY-MM-DD):", booking.checkOut || '');
    if (!newCheckOut) return;

    try {
      const res = await fetch(`/api/bookings/${booking._id}/reschedule`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` 
        },
        body: JSON.stringify({ checkIn: newCheckIn, checkOut: newCheckOut, date: newCheckIn })
      });
      if (res.ok) {
        alert("Booking rescheduled successfully.");
        fetchHistory();
      } else {
        const data = await res.json();
        alert(data.message || "Failed to reschedule.");
      }
    } catch(err) {
      console.error(err);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
      const res = await fetch(`/api/bookings/${id}/cancel`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      if (res.ok) {
        alert("Booking cancelled successfully.");
        fetchHistory();
      } else {
        const data = await res.json();
        alert(data.message || "Failed to cancel.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadTicket = (item, type) => {
    // Generate a simple mock invoice logic 
    const content = type === 'flight' 
      ? `=== TRIPSPHERE E-TICKET ===\nTicket: ${item.ticketNumber}\nFlight: ${item.flight?.airline} ${item.flight?.flightNumber}\nRoute: ${item.flight?.source} to ${item.flight?.destination}\nSeat: ${item.seatNumber}\nDate Issued: ${new Date(item.createdAt).toLocaleDateString()}\nTotal Paid: ${formatCurrencyINR(item.totalFare)}\n`
      : `=== TRIPSPHERE BOOKING INVOICE ===\nBooking ID: ${item._id}\nType: ${item.hotelId ? 'Hotel Stay' : 'Destination Tour'}\nName: ${item.hotelId?.name || item.destinationId?.name}\nDates: ${item.checkIn || 'N/A'} - ${item.checkOut || 'N/A'}\nGuests: ${item.persons || 1}\nTotal Paid: ${formatCurrencyINR(item.totalPrice)}\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = type === 'flight' ? `${item.ticketNumber}.txt` : `Booking_${item._id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveOffline = (item, type) => {
    const offlineKey = `tripsphere_offline_${type}_${item._id}`;
    localStorage.setItem(offlineKey, JSON.stringify(item));
    alert(`${type === 'flight' ? 'Flight' : 'Booking'} saved for offline access!`);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay profile-overlay">
      <div className="profile-modal animate-fade-up">
        <button className="close-modal" onClick={onClose}>×</button>
        
        <div className="profile-header">
          <h2 className="title-font">My Bookings & History</h2>
          <p>Welcome back, {user?.name}</p>
        </div>

        <div className="dev-actions" style={{ display: 'flex', gap: '10px', padding: '0 2rem 1rem', flexWrap: 'wrap' }}>
          <button 
            style={{ padding: '0.5rem 1rem', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }}
            onClick={async () => {
              try {
                await fetch('/api/notifications/simulate-price-drop', { method: 'POST', headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
                alert("Simulated Price Drop Alert!");
              } catch(e) {}
            }}
          >⚙️ Sim Price Drop</button>
          
          <button 
            style={{ padding: '0.5rem 1rem', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }}
            onClick={async () => {
              try {
                await fetch('/api/notifications/simulate-travel-reminder', { method: 'POST', headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
                alert("Simulated Travel Reminder!");
              } catch(e) {}
            }}
          >⚙️ Sim Travel Reminder</button>

          <button 
            style={{ padding: '0.5rem 1rem', background: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }}
            onClick={async () => {
              try {
                const res = await fetch('/api/users/make-admin', { method: 'PUT', headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } });
                const data = await res.json();
                alert(data.message);
                // Also update local storage role
                const u = JSON.parse(localStorage.getItem('user'));
                if (u) { u.role = 'admin'; localStorage.setItem('user', JSON.stringify(u)); window.location.reload(); }
              } catch(e) {}
            }}
          >👑 Make Me Admin</button>
        </div>

        <div className="profile-tabs">
          <button className={`p-tab ${activeTab === 'flights' ? 'active' : ''}`} onClick={() => setActiveTab('flights')}>Flight Tickets</button>
          <button className={`p-tab ${activeTab === 'hotels' ? 'active' : ''}`} onClick={() => setActiveTab('hotels')}>Hotels & Tours</button>
        </div>

        <div className="profile-content">
          {loading ? (
            <p style={{ textAlign: 'center', color: '#94A3B8' }}>Loading your history...</p>
          ) : activeTab === 'flights' ? (
            <div className="history-list">
              {tickets.length === 0 ? <p className="empty-state">No flight tickets found.</p> : tickets.map(ticket => (
                <div key={ticket._id} className="history-card">
                  <div className="h-left">
                    <span className="h-badge">Flight</span>
                    <h4>{ticket.flight?.source} ➔ {ticket.flight?.destination}</h4>
                    <p className="h-sub">Seat: {ticket.seatNumber} | {ticket.flight?.airline}</p>
                    <p className="h-price">{formatCurrencyINR(ticket.totalFare)}</p>
                  </div>
                  <div className="h-right">
                    <p className="h-status text-primary">Confirmed</p>
                    <div className="h-actions">
                      <button className="btn-action" onClick={() => handleDownloadTicket(ticket, 'flight')}>E-Ticket</button>
                      <button className="btn-action" onClick={() => handleSaveOffline(ticket, 'flight')} style={{ background: '#6366f1', color: 'white' }}>💾 Offline</button>
                      <button className="btn-action" onClick={() => handleRescheduleFlight(ticket)}>Change Seat</button>
                      <button className="btn-action" onClick={handleSetReminder} style={{ background: '#10b981', color: 'white' }}>🔔 Reminder</button>
                      <button className="btn-alert" onClick={() => handleCancelFlight(ticket._id)}>Cancel</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="history-list">
              {bookings.length === 0 ? <p className="empty-state">No past bookings found.</p> : bookings.map(booking => (
                <div key={booking._id} className="history-card">
                  <div className="h-left">
                    <span className="h-badge" style={{background: booking.hotelId ? '#F59E0B' : '#8B5CF6'}}>
                      {booking.hotelId ? 'Hotel' : 'Tour'}
                    </span>
                    <h4>{booking.hotelId?.name || booking.destinationId?.name || booking.tourPackageId?.title || booking.guideId?.name || 'Booking Package'}</h4>
                    <p className="h-sub">Dates: {booking.checkIn || booking.date || 'N/A'} - {booking.checkOut || 'N/A'}</p>
                    <p className="h-price">{formatCurrencyINR(booking.totalPrice)} ({booking.persons} Persons)</p>
                  </div>
                  <div className="h-right">
                    <p className="h-status text-primary">Confirmed</p>
                    <div className="h-actions" style={{display: 'flex', gap: '0.4rem', flexWrap: 'wrap'}}>
                      <button className="btn-action" onClick={() => handleDownloadTicket(booking, 'booking')}>Invoice</button>
                      <button className="btn-action" onClick={() => handleSaveOffline(booking, 'booking')} style={{ background: '#6366f1', color: 'white' }}>💾 Offline</button>
                      {booking.hotelId && <button className="btn-action" onClick={() => handleRescheduleBooking(booking)}>Reschedule</button>}
                      <button className="btn-action" onClick={handleSetReminder} style={{ background: '#10b981', color: 'white' }}>🔔 Reminder</button>
                      <button className="btn-alert" onClick={() => handleCancelBooking(booking._id)}>Cancel</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileModal;

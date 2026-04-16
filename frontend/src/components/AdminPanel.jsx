import { useState, useEffect } from 'react';
import './AdminPanel.css';
import { formatCurrencyINR } from '../utils/formatters';

const AdminPanel = ({ isOpen, onClose, user }) => {
  const [activeTab, setActiveTab] = useState('overview'); // overview, users, packages, bookings
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPackageForm, setShowPackageForm] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [packageForm, setPackageForm] = useState({
    title: '',
    destination: '',
    durationDays: '',
    price: '',
    description: '',
    highlights: '',
    includes: '',
    excludes: '',
    image: ''
  });

  useEffect(() => {
    if (isOpen && user && user.role === 'admin') {
      fetchData();
      if (activeTab === 'packages') {
        fetchDestinations();
      }
    }
  }, [isOpen, user, activeTab]);

  const getHeaders = () => ({
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const res = await fetch('/api/admin/stats', { headers: getHeaders() });
        if (res.ok) setStats(await res.json());
      } else if (activeTab === 'users') {
        const res = await fetch('/api/admin/users', { headers: getHeaders() });
        if (res.ok) setUsers(await res.json());
      } else if (activeTab === 'packages') {
        const res = await fetch('/api/tour-packages', { headers: getHeaders() });
        if (res.ok) setPackages(await res.json());
      } else if (activeTab === 'bookings') {
        const res = await fetch('/api/admin/bookings', { headers: getHeaders() });
        if (res.ok) setBookings(await res.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDestinations = async () => {
    try {
      const res = await fetch('/api/destinations');
      if (res.ok) setDestinations(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ role: newRole })
      });
      if (res.ok) {
        alert("Role updated");
        fetchData();
      }
    } catch(err) { console.error(err); }
  };

  const handleBookingStatusChange = async (bookingId, newStatus) => {
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}/status`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        alert("Booking Status Updated");
        fetchData();
      }
    } catch(err) { console.error(err); }
  };

  const handleDeleteUser = async (userId) => {
    if(!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (res.ok) fetchData();
    } catch(err) { console.error(err); }
  };

  const handleUpdatePackagePrice = async (pkgId, currentPrice) => {
    const newPrice = prompt("Enter new price:", currentPrice);
    if (!newPrice) return;
    try {
      const res = await fetch(`/api/admin/packages/${pkgId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ price: Number(newPrice) })
      });
      if (res.ok) {
        alert("Price updated!");
        fetchData();
      }
    } catch(err) { console.error(err); }
  };

  const handleDeletePackage = async (pkgId) => {
    if(!window.confirm("Delete package?")) return;
    try {
      const res = await fetch(`/api/admin/packages/${pkgId}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (res.ok) fetchData();
    } catch(err) { console.error(err); }
  };

  const handleCreatePackage = async () => {
    const title = prompt("Package Name:");
    const price = prompt("Base Price:");
    const duration = prompt("Duration (Number of Days):");
    if(!title || !price || !duration) return;
    try {
      const res = await fetch(`/api/admin/packages`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ title: title, price: Number(price), durationDays: Number(duration) })
      });
      if(res.ok) {
        alert("Package Created");
        fetchData();
      } else {
        const error = await res.json();
        alert(error.error || "Creation failed");
      }
    } catch(err) { console.error(err); }
  }

  const handleOpenPackageForm = (pkg = null) => {
    if (pkg) {
      setEditingPackage(pkg);
      setPackageForm({
        title: pkg.title || '',
        destination: pkg.destination?._id || pkg.destination || '',
        durationDays: pkg.durationDays || '',
        price: pkg.price || '',
        description: pkg.description || '',
        highlights: pkg.highlights ? pkg.highlights.join(', ') : '',
        includes: pkg.includes ? pkg.includes.join(', ') : '',
        excludes: pkg.excludes ? pkg.excludes.join(', ') : '',
        image: pkg.image || ''
      });
    } else {
      setEditingPackage(null);
      setPackageForm({
        title: '',
        destination: '',
        durationDays: '',
        price: '',
        description: '',
        highlights: '',
        includes: '',
        excludes: '',
        image: ''
      });
    }
    setShowPackageForm(true);
  };

  const handleClosePackageForm = () => {
    setShowPackageForm(false);
    setEditingPackage(null);
    setPackageForm({
      title: '',
      destination: '',
      durationDays: '',
      price: '',
      description: '',
      highlights: '',
      includes: '',
      excludes: '',
      image: ''
    });
  };

  const handlePackageFormSubmit = async (e) => {
    e.preventDefault();
    
    const packageData = {
      title: packageForm.title,
      destination: packageForm.destination,
      durationDays: Number(packageForm.durationDays),
      price: Number(packageForm.price),
      description: packageForm.description,
      highlights: packageForm.highlights.split(',').map(h => h.trim()).filter(h => h),
      includes: packageForm.includes.split(',').map(i => i.trim()).filter(i => i),
      excludes: packageForm.excludes.split(',').map(e => e.trim()).filter(e => e),
      image: packageForm.image
    };

    try {
      const url = editingPackage 
        ? `/api/admin/packages/${editingPackage._id}`
        : '/api/admin/packages';
      const method = editingPackage ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: getHeaders(),
        body: JSON.stringify(packageData)
      });

      if (res.ok) {
        alert(editingPackage ? "Package Updated" : "Package Created");
        handleClosePackageForm();
        fetchData();
      } else {
        const error = await res.json();
        alert(error.error || "Operation failed");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred");
    }
  };

  const handlePackageFormChange = (field, value) => {
    setPackageForm(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  if (user?.role !== 'admin') {
    return (
      <div className="modal-overlay">
        <div className="admin-modal animate-fade-up">
          <button className="close-modal" onClick={onClose}>×</button>
          <h2>Access Denied</h2>
          <p>You do not have permission to view the Admin Panel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay admin-overlay">
      <div className="admin-modal animate-fade-up">
        <div className="admin-header">
          <h2 className="title-font">System Admin Panel</h2>
          <button className="close-modal" onClick={onClose}>×</button>
        </div>

        <div className="admin-layout">
          <div className="admin-sidebar">
            <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>📊 Overview</button>
            <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>👥 Manage Users</button>
            <button className={activeTab === 'packages' ? 'active' : ''} onClick={() => setActiveTab('packages')}>🏝️ Travel Packages</button>
            <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>📅 Monitor Bookings</button>
          </div>

          <div className="admin-content-area">
            {loading && <p>Loading data...</p>}
            
            {!loading && activeTab === 'overview' && stats && (
              <div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Total Users</h3>
                    <div className="stat-value">{stats.totalUsers}</div>
                    <p className="stat-subtitle">Registered users</p>
                  </div>
                  <div className="stat-card">
                    <h3>Total Bookings</h3>
                    <div className="stat-value">{stats.totalBookings}</div>
                    <p className="stat-subtitle">All time bookings</p>
                  </div>
                  <div className="stat-card">
                    <h3>Active Packages</h3>
                    <div className="stat-value">{stats.totalPackages}</div>
                    <p className="stat-subtitle">Available packages</p>
                  </div>
                  <div className="stat-card" style={{background: 'var(--primary)', color: 'white'}}>
                    <h3>Est. Revenue</h3>
                    <div className="stat-value">{formatCurrencyINR(stats.totalRevenue)}</div>
                    <p className="stat-subtitle" style={{color: 'rgba(255,255,255,0.8)'}}>From all bookings</p>
                  </div>
                </div>
                
                <div className="admin-quick-actions">
                  <h3>Quick Actions</h3>
                  <div className="quick-actions-grid">
                    <button className="quick-action-btn" onClick={() => setActiveTab('users')}>
                      👥 Manage Users
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('packages')}>
                      🏝️ Add Package
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('bookings')}>
                      📅 View Bookings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {!loading && activeTab === 'users' && (
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Identifier</th>
                      <th>Role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u._id}>
                        <td>{u.name}</td>
                        <td>{u.email || u.mobile}</td>
                        <td>
                          <select 
                            value={u.role} 
                            onChange={(e) => handleRoleChange(u._id, e.target.value)}
                            disabled={u._id === user._id}
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td>
                          <button className="btn-table-danger" disabled={u._id === user._id} onClick={() => handleDeleteUser(u._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {!loading && activeTab === 'packages' && (
              <div className="packages-mgmt">
                <div className="package-actions">
                  <button className="btn-primary" onClick={() => handleOpenPackageForm()}>+ New Package</button>
                  <div className="package-stats">
                    <span>Total Packages: {packages.length}</span>
                  </div>
                </div>

                {showPackageForm && (
                  <div className="package-form-modal">
                    <div className="package-form-overlay" onClick={handleClosePackageForm}></div>
                    <div className="package-form-content">
                      <div className="package-form-header">
                        <h3>{editingPackage ? 'Edit Package' : 'Create New Package'}</h3>
                        <button className="close-form" onClick={handleClosePackageForm}>×</button>
                      </div>
                      <form onSubmit={handlePackageFormSubmit} className="package-form">
                        <div className="form-row">
                          <div className="form-group">
                            <label>Package Title *</label>
                            <input
                              type="text"
                              value={packageForm.title}
                              onChange={(e) => handlePackageFormChange('title', e.target.value)}
                              required
                            />
                          </div>
                          <div className="form-group">
                            <label>Destination</label>
                            <select
                              value={packageForm.destination}
                              onChange={(e) => handlePackageFormChange('destination', e.target.value)}
                            >
                              <option value="">Select Destination</option>
                              {destinations.map(dest => (
                                <option key={dest._id} value={dest._id}>{dest.name}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label>Duration (Days) *</label>
                            <input
                              type="number"
                              value={packageForm.durationDays}
                              onChange={(e) => handlePackageFormChange('durationDays', e.target.value)}
                              required
                              min="1"
                            />
                          </div>
                          <div className="form-group">
                            <label>Price (₹) *</label>
                            <input
                              type="number"
                              value={packageForm.price}
                              onChange={(e) => handlePackageFormChange('price', e.target.value)}
                              required
                              min="0"
                            />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Description</label>
                          <textarea
                            value={packageForm.description}
                            onChange={(e) => handlePackageFormChange('description', e.target.value)}
                            rows="3"
                          />
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label>Highlights (comma-separated)</label>
                            <input
                              type="text"
                              value={packageForm.highlights}
                              onChange={(e) => handlePackageFormChange('highlights', e.target.value)}
                              placeholder="Sightseeing, Adventure, Culture..."
                            />
                          </div>
                          <div className="form-group">
                            <label>Includes (comma-separated)</label>
                            <input
                              type="text"
                              value={packageForm.includes}
                              onChange={(e) => handlePackageFormChange('includes', e.target.value)}
                              placeholder="Accommodation, Meals, Transport..."
                            />
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label>Excludes (comma-separated)</label>
                            <input
                              type="text"
                              value={packageForm.excludes}
                              onChange={(e) => handlePackageFormChange('excludes', e.target.value)}
                              placeholder="Flights, Personal expenses..."
                            />
                          </div>
                          <div className="form-group">
                            <label>Image URL</label>
                            <input
                              type="url"
                              value={packageForm.image}
                              onChange={(e) => handlePackageFormChange('image', e.target.value)}
                              placeholder="https://..."
                            />
                          </div>
                        </div>
                        <div className="form-actions">
                          <button type="button" className="btn-secondary" onClick={handleClosePackageForm}>Cancel</button>
                          <button type="submit" className="btn-primary">
                            {editingPackage ? 'Update Package' : 'Create Package'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                <div className="data-table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Package Name</th>
                        <th>Destination</th>
                        <th>Duration</th>
                        <th>Price</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {packages.map(p => (
                        <tr key={p._id}>
                          <td>{p.title || p.name}</td>
                          <td>{p.destination?.name || 'N/A'}</td>
                          <td>{p.durationDays} Days</td>
                          <td>{formatCurrencyINR(p.price)}</td>
                          <td>
                            <button className="btn-table-primary" onClick={() => handleOpenPackageForm(p)}>Edit</button>
                            <button className="btn-table-danger" onClick={() => handleDeletePackage(p._id)}>Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {!loading && activeTab === 'bookings' && (
              <div className="bookings-mgmt">
                <div className="booking-stats">
                  <span>Total Bookings: {bookings.length}</span>
                  <span>Pending: {bookings.filter(b => b.status === 'Pending').length}</span>
                  <span>Confirmed: {bookings.filter(b => b.status === 'Confirmed').length}</span>
                  <span>Completed: {bookings.filter(b => b.status === 'Completed').length}</span>
                </div>
                <div className="data-table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Service Type</th>
                        <th>Service Name</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(b => {
                        const serviceType = b.hotelId ? 'Hotel' : b.destinationId ? 'Destination' : b.tourPackageId ? 'Tour Package' : b.guideId ? 'Guide' : 'Booking';
                        const serviceName = b.hotelId?.name || b.destinationId?.name || b.tourPackageId?.title || b.guideId?.name || 'N/A';
                        return (
                          <tr key={b._id}>
                            <td style={{fontSize: '0.8rem', fontFamily: 'monospace'}}>{b._id.slice(-8)}</td>
                            <td>{b.userId?.name || 'Unknown'}</td>
                            <td>{serviceType}</td>
                            <td>{serviceName}</td>
                            <td>{formatCurrencyINR(b.totalPrice)}</td>
                            <td>
                              <select 
                                value={b.status || 'Confirmed'} 
                                onChange={(e) => handleBookingStatusChange(b._id, e.target.value)}
                                className="status-dropdown"
                                style={{ 
                                  background: b.status === 'Confirmed' ? '#dcfce7' : 
                                             b.status === 'Pending' ? '#fef9c3' : 
                                             b.status === 'Cancelled' ? '#fee2e2' : '#f0f9ff',
                                  color: b.status === 'Confirmed' ? '#166534' : 
                                        b.status === 'Pending' ? '#854d0e' : 
                                        b.status === 'Cancelled' ? '#991b1b' : '#0369a1',
                                  border: '1px solid rgba(255,255,255,0.2)', 
                                  color: '#000', 
                                  padding: '0.4rem', 
                                  borderRadius: '4px' 
                                }}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Cancelled">Cancelled</option>
                                <option value="Completed">Completed</option>
                              </select>
                            </td>
                            <td style={{fontSize: '0.85rem'}}>{new Date(b.createdAt).toLocaleDateString()}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

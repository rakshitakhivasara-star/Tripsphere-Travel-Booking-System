import { useState } from 'react';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [view, setView] = useState('login'); // 'login', 'register', 'otp'
  const [formData, setFormData] = useState({
    name: '', identifier: '', email: '', mobile: '', password: '', otpCode: ''
  });
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      
      // FOR DEVELOPMENT: Show the OTP in an alert so it's super easy to copy
      if (data.devOtpCode) {
        alert(`DEV MODE: Your OTP is ${data.devOtpCode}. (In production, this would be an email/SMS).`);
      }

      setUserId(data.userId); // Received from backend to verify OTP
      setView('otp');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/users/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userId,
          otpCode: formData.otpCode.trim()
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'OTP Verification failed');
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      onLoginSuccess(data.user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: formData.identifier,
          password: formData.password
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      onLoginSuccess(data.user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-modal">
        <button className="auth-close" onClick={onClose}>×</button>
        
        <div className="auth-header">
          <h2 className="title-font">
            {view === 'login' && 'Welcome Back'}
            {view === 'register' && 'Join TripSphere'}
            {view === 'otp' && 'Verify Your Account'}
          </h2>
          <p>
            {view === 'login' && 'Sign in to access your bookings and favorites.'}
            {view === 'register' && 'Create your account for premium experiences.'}
            {view === 'otp' && 'Enter the 6-digit code sent to you.'}
          </p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        {view === 'login' && (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="auth-input-group">
              <label>Email or Mobile Number</label>
              <input type="text" name="identifier" value={formData.identifier} onChange={handleChange} required placeholder="test@example.com" />
            </div>
            <div className="auth-input-group">
              <label>Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-auth-primary" disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
            <p className="auth-switch">
              Don't have an account? <span onClick={() => { setView('register'); setError(null); }}>Sign up</span>
            </p>
          </form>
        )}

        {view === 'register' && (
          <form onSubmit={handleRegister} className="auth-form">
            <div className="auth-input-group">
              <label>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
            </div>
            <div className="auth-input-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="(Optional if mobile)" />
            </div>
            <div className="auth-input-group">
              <label>Mobile Number</label>
              <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="(Optional if email)" />
            </div>
            <div className="auth-input-group">
              <label>Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Create a strong password" />
            </div>
            <button type="submit" className="btn-auth-primary" disabled={loading}>
              {loading ? 'Creating Account...' : 'Continue'}
            </button>
            <p className="auth-switch">
              Already have an account? <span onClick={() => { setView('login'); setError(null); }}>Sign in</span>
            </p>
          </form>
        )}

        {view === 'otp' && (
          <form onSubmit={handleVerifyOTP} className="auth-form">
             <div className="auth-input-group">
              <label>6-Digit OTP</label>
              <input type="text" name="otpCode" value={formData.otpCode} onChange={handleChange} required placeholder="e.g. 123456" maxLength={6} />
            </div>
            <button type="submit" className="btn-auth-primary" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify & Login'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;

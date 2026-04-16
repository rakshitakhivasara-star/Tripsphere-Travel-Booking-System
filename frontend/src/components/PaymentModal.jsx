import { useState } from 'react';
import './PaymentModal.css';
import { formatCurrencyINR } from '../utils/formatters';

const PaymentModal = ({ isOpen, paymentData, onClose, onPaymentSuccess, user }) => {
  const [method, setMethod] = useState('card'); // 'card', 'upi', 'netbanking', 'cod'
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  
  const [upiId, setUpiId] = useState('');
  
  const [bank, setBank] = useState('');

  if (!isOpen || !paymentData) return null;

  const handleProcessPayment = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError('');

    // Basic Validation
    if (method === 'card' && (!cardNumber || !expiry || !cvv)) {
      setError('Please fill in all card details');
      setProcessing(false);
      return;
    }
    if (method === 'upi' && !upiId.includes('@')) {
      setError('Please enter a valid UPI ID');
      setProcessing(false);
      return;
    }
    if (method === 'netbanking' && !bank) {
      setError('Please select a bank');
      setProcessing(false);
      return;
    }

    try {
      // API call to backend payment simulator
      const res = await fetch('/api/payments/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: user ? user._id : null,
          booking: paymentData.bookingId || null,
          amount: paymentData.amount,
          paymentMethod: method
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Payment failed');

      // Simulate a network delay for realism
      setTimeout(() => {
        setProcessing(false);
        onPaymentSuccess({ transactionId: data.transactionId, method });
      }, 1500);

    } catch (err) {
      setError(err.message);
      setProcessing(false);
    }
  };

  return (
    <div className="modal-overlay payment-overlay">
      <div className="payment-modal animate-fade-up">
        <button className="close-modal" onClick={onClose} disabled={processing}>×</button>
        
        <div className="payment-header">
          <h2 className="title-font">Secure Checkout</h2>
          <p className="payment-reason">{paymentData.description}</p>
          <h3 className="payment-amount">Total: {formatCurrencyINR(paymentData.amount)}</h3>
        </div>

        {error && <div className="payment-error">{error}</div>}

        <div className="payment-tabs">
          <button className={`p-tab ${method === 'card' ? 'active' : ''}`} onClick={() => setMethod('card')}>Credit/Debit</button>
          <button className={`p-tab ${method === 'upi' ? 'active' : ''}`} onClick={() => setMethod('upi')}>UPI</button>
          <button className={`p-tab ${method === 'netbanking' ? 'active' : ''}`} onClick={() => setMethod('netbanking')}>Net Banking</button>
          <button className={`p-tab ${method === 'cod' ? 'active' : ''}`} onClick={() => setMethod('cod')}>Cash on Delivery</button>
        </div>

        <form onSubmit={handleProcessPayment} className="payment-form">
          {method === 'card' && (
            <div className="payment-view card-view">
              <label>Card Number</label>
              <input type="text" placeholder="XXXX XXXX XXXX XXXX" maxLength="16" value={cardNumber} onChange={e=>setCardNumber(e.target.value)} />
              
              <div className="payment-row">
                <div className="input-group">
                  <label>Expiry (MM/YY)</label>
                  <input type="text" placeholder="MM/YY" maxLength="5" value={expiry} onChange={e=>setExpiry(e.target.value)} />
                </div>
                <div className="input-group">
                  <label>CVV</label>
                  <input type="password" placeholder="123" maxLength="3" value={cvv} onChange={e=>setCvv(e.target.value)} />
                </div>
              </div>
              <label>Name on Card</label>
              <input type="text" placeholder="Aarav Sharma" />
            </div>
          )}

          {method === 'upi' && (
            <div className="payment-view upi-view">
              <label>Enter UPI ID (VPA)</label>
              <input type="text" placeholder="username@bank" value={upiId} onChange={e=>setUpiId(e.target.value)} />
              <p className="upi-info">A payment request will be sent to your UPI app. Please approve within 5 minutes.</p>
            </div>
          )}

          {method === 'netbanking' && (
            <div className="payment-view netbanking-view">
              <label>Select Bank</label>
              <select value={bank} onChange={e=>setBank(e.target.value)}>
                <option value="">-- Choose your bank --</option>
                <option value="HDFC">HDFC Bank</option>
                <option value="SBI">State Bank of India</option>
                <option value="ICICI">ICICI Bank</option>
                <option value="Axis">Axis Bank</option>
                <option value="Kotak">Kotak Mahindra</option>
                <option value="Citi">Citibank</option>
              </select>
              <p className="netbanking-info">You will be strongly redirected to your bank's secure portal.</p>
            </div>
          )}

          {method === 'cod' && (
            <div className="payment-view cod-view" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <h4 style={{ color: '#FBBF24', marginBottom: '1rem', fontSize: '1.2rem' }}>Pay with Cash Later</h4>
              <p style={{ color: '#94A3B8', lineHeight: '1.5' }}>You can pay the full amount in cash to our executive upon delivery or rendezvous.</p>
            </div>
          )}

          <button type="submit" className="btn-primary pay-btn" disabled={processing}>
            {processing ? (
              <span className="processing-text">Processing...</span>
            ) : method === 'cod' ? (
              `Confirm Order for ${formatCurrencyINR(paymentData.amount)}`
            ) : (
              `Pay ${formatCurrencyINR(paymentData.amount)} Securely`
            )}
            {(!processing && method !== 'cod') && <span className="lock-icon">🔒</span>}
          </button>
        </form>

        <div className="payment-footer">
          <p>🔒 256-bit SSL encrypted & secure.</p>
          <div className="payment-brands">
            <span>Visa</span> | <span>Mastercard</span> | <span>RuPay</span> | <span>UPI</span> | <span>COD</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;

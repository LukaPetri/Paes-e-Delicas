import React, { useState } from 'react';

function PaymentPage({ cart, orderInfo, onNext, onBack }) {
  const [paid, setPaid] = useState(false);

  // Simulate payment: just require a card number format (no real processing)
  const [card, setCard] = useState('');
  const [error, setError] = useState('');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePay = () => {
    if (!/^\d{16}$/.test(card)) {
      setError('Enter a valid 16-digit card number.');
      return;
    }
    setPaid(true);
    setTimeout(onNext, 1000); // Simulate delay
  };

  if (paid) {
    return <div>Payment successful! Redirecting…</div>;
  }

  return (
    <div>
      <h2>Payment</h2>
      <div className="order-summary">
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>
      <label htmlFor="card">Card Number (Just a demo: enter 16 digits)</label>
      <input
        id="card"
        name="card"
        value={card}
        onChange={e => setCard(e.target.value)}
        maxLength="16"
        inputMode="numeric"
        aria-required="true"
        aria-invalid={!!error}
      />
      {error && <div style={{color:'red'}}>{error}</div>}
      <div style={{marginTop:'1rem'}}>
        <button onClick={onBack}>Back</button>
        <button onClick={handlePay}>Pay</button>
      </div>
    </div>
  );
}

export default PaymentPage;
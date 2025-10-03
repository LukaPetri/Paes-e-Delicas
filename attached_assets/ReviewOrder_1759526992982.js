import React from 'react';

function ReviewOrder({ cart, orderInfo, onNext, onBack }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>Review Your Order</h2>
      <div className="order-summary" tabIndex="0">
        <h3>Items</h3>
        <ul>
          {cart.map(item => (
            <li key={item.id}>
              {item.name} × {item.quantity} (${(item.price * item.quantity).toFixed(2)})
            </li>
          ))}
        </ul>
        <div><strong>Total: ${total.toFixed(2)}</strong></div>
      </div>
      <div className="order-summary" tabIndex="0">
        <h3>Contact Info</h3>
        <div>Name: {orderInfo.name}</div>
        <div>Phone: {orderInfo.phone}</div>
        <div>Email: {orderInfo.email}</div>
        <div>Method: {orderInfo.method === "pickup" ? "Pickup" : "Delivery"}</div>
        {orderInfo.method === "delivery" && (
          <div>Address: {orderInfo.address}</div>
        )}
      </div>
      <button onClick={onBack}>Back</button>
      <button onClick={onNext}>Next: Payment</button>
    </div>
  );
}

export default ReviewOrder;
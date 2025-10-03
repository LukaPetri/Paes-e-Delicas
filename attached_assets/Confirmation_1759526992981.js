import React from 'react';

function Confirmation({ cart, orderInfo, onRestart }) {
  return (
    <div>
      <h2 tabIndex="0">Thank you for your order!</h2>
      <div className="order-summary">
        <h3>Order placed for:</h3>
        <ul>
          {cart.map(item => (
            <li key={item.id}>
              {item.name} × {item.quantity}
            </li>
          ))}
        </ul>
        <div>
          {orderInfo.method === 'pickup'
            ? <span>We’ll have your order ready for pickup at the bakery.</span>
            : (
              <span>
                We’ll deliver to: <strong>{orderInfo.address}</strong>
              </span>
            )
          }
        </div>
      </div>
      <button onClick={onRestart}>New Order</button>
    </div>
  );
}

export default Confirmation;
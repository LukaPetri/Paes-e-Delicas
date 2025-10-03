import React, { useState } from 'react';

function OrderForm({ cart, orderInfo, setOrderInfo, onNext, onBack }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!orderInfo.name) e.name = "Name required";
    if (!orderInfo.phone) e.phone = "Phone required";
    if (!orderInfo.email) e.email = "Email required";
    if (orderInfo.method === 'delivery') {
      if (!orderInfo.address) e.address = "Address required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setOrderInfo({ ...orderInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onNext();
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Order Information">
      <h2>Contact & Pickup/Delivery Info</h2>
      <label htmlFor="name">Full Name</label>
      <input
        id="name"
        name="name"
        value={orderInfo.name}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.name}
      />
      {errors.name && <div style={{color:'red'}}>{errors.name}</div>}

      <label htmlFor="phone">Phone</label>
      <input
        id="phone"
        name="phone"
        value={orderInfo.phone}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.phone}
      />
      {errors.phone && <div style={{color:'red'}}>{errors.phone}</div>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        value={orderInfo.email}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.email}
      />
      {errors.email && <div style={{color:'red'}}>{errors.email}</div>}

      <label>Order Method</label>
      <select
        name="method"
        value={orderInfo.method}
        onChange={handleChange}
        aria-required="true"
      >
        <option value="pickup">Pickup at Bakery</option>
        <option value="delivery">Home Delivery</option>
      </select>

      {orderInfo.method === 'delivery' && (
        <>
          <label htmlFor="address">Delivery Address</label>
          <input
            id="address"
            name="address"
            value={orderInfo.address}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.address}
          />
          {errors.address && <div style={{color:'red'}}>{errors.address}</div>}
        </>
      )}

      <div style={{marginTop:'1rem'}}>
        <button type="button" onClick={onBack}>Back</button>
        <button type="submit">Next: Review</button>
      </div>
    </form>
  );
}

export default OrderForm;
import React from 'react';

function ProductList({ products, cart, setCart, onNext }) {
  const handleAdd = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleRemove = (id) => {
    setCart((prev) =>
      prev
        .map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  return (
    <div>
      <h1 tabIndex="0">Bakery Menu</h1>
      <ul aria-label="product-list">
        {products.map(product => (
          <li key={product.id} style={{marginBottom: '1rem'}}>
            <span style={{fontWeight:'bold'}}>{product.name}</span> — ${product.price.toFixed(2)}
            <div>{product.description}</div>
            <div>
              <button
                aria-label={`Add one ${product.name}`}
                onClick={() => handleAdd(product)}
              >+</button>
              <button
                aria-label={`Remove one ${product.name}`}
                onClick={() => handleRemove(product.id)}
                disabled={!cart.find(item => item.id === product.id)}
              >-</button>
              <span aria-label={`Quantity of ${product.name}`}>
                {cart.find(item => item.id === product.id)?.quantity || 0}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <button
        onClick={onNext}
        disabled={cart.length === 0}
        aria-disabled={cart.length === 0}
      >
        Next: Your Info
      </button>
    </div>
  );
}

export default ProductList;
import ProductListPage from '../ProductListPage';
import { useState } from 'react';

export default function ProductListPageExample() {
  const [cart, setCart] = useState([]);
  
  return (
    <ProductListPage 
      cart={cart}
      setCart={setCart}
      onNext={() => console.log('Next step')} 
    />
  );
}

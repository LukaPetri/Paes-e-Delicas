import ProductListPage from '../ProductListPage';
import { useState } from 'react';
import type { CartItem } from '@shared/schema';

export default function ProductListPageExample() {
  const [cart, setCart] = useState<CartItem[]>([]);
  
  return (
    <ProductListPage 
      cart={cart}
      setCart={setCart}
      onNext={() => console.log('Next step')} 
    />
  );
}

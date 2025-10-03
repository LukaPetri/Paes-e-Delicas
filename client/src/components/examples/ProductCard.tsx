import ProductCard from '../ProductCard';
import { useState } from 'react';
import sourdoughImage from '@assets/generated_images/Sourdough_bread_product_photo_ea6ce81f.png';

export default function ProductCardExample() {
  const [quantity, setQuantity] = useState(0);
  
  const product = {
    id: '1',
    name: 'Artisan Sourdough',
    description: 'Traditional sourdough with crispy crust',
    price: '8.99',
    imageUrl: sourdoughImage,
  };

  return (
    <div className="max-w-sm">
      <ProductCard
        product={product}
        quantity={quantity}
        onAdd={() => setQuantity(q => q + 1)}
        onRemove={() => setQuantity(q => Math.max(0, q - 1))}
      />
    </div>
  );
}

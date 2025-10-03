import CartSummary from '../CartSummary';
import sourdoughImage from '@assets/generated_images/Sourdough_bread_product_photo_ea6ce81f.png';
import croissantImage from '@assets/generated_images/Croissant_product_photo_a631ade5.png';

export default function CartSummaryExample() {
  const items = [
    {
      id: '1',
      name: 'Artisan Sourdough',
      description: 'Traditional sourdough',
      price: '8.99',
      imageUrl: sourdoughImage,
      quantity: 2,
    },
    {
      id: '2',
      name: 'Croissants',
      description: 'Buttery and flaky',
      price: '4.99',
      imageUrl: croissantImage,
      quantity: 4,
    },
  ];

  return (
    <div className="max-w-md">
      <CartSummary items={items} onCheckout={() => console.log('Checkout clicked')} />
    </div>
  );
}

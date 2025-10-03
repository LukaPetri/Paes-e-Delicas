import ReviewOrderPage from '../ReviewOrderPage';
import sourdoughImage from '@assets/generated_images/Sourdough_bread_product_photo_ea6ce81f.png';

export default function ReviewOrderPageExample() {
  const cart = [
    {
      id: '1',
      name: 'Artisan Sourdough',
      description: 'Traditional sourdough',
      price: '8.99',
      imageUrl: sourdoughImage,
      quantity: 2,
    },
  ];

  const orderInfo = {
    name: 'John Smith',
    phone: '555-1234',
    email: 'john@example.com',
    method: 'delivery' as const,
    address: '123 Main St, City, State 12345',
  };

  return (
    <ReviewOrderPage
      cart={cart}
      orderInfo={orderInfo}
      onNext={() => console.log('Next')}
      onBack={() => console.log('Back')}
    />
  );
}

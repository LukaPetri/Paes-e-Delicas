import PaymentPage from '../PaymentPage';
import sourdoughImage from '@assets/generated_images/Sourdough_bread_product_photo_ea6ce81f.png';

export default function PaymentPageExample() {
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

  return (
    <PaymentPage
      cart={cart}
      onNext={() => console.log('Payment complete')}
      onBack={() => console.log('Back')}
    />
  );
}

import OrderFormPage from '../OrderFormPage';
import sourdoughImage from '@assets/generated_images/Sourdough_bread_product_photo_ea6ce81f.png';

export default function OrderFormPageExample() {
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
    name: '',
    phone: '',
    email: '',
    method: 'pickup' as const,
    address: '',
  };

  return (
    <OrderFormPage
      cart={cart}
      orderInfo={orderInfo}
      onUpdate={(info) => console.log('Updated:', info)}
      onNext={() => console.log('Next')}
      onBack={() => console.log('Back')}
    />
  );
}

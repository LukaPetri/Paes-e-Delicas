import { useState } from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ProductListPage from '@/pages/ProductListPage';
import OrderFormPage from '@/pages/OrderFormPage';
import ReviewOrderPage from '@/pages/ReviewOrderPage';
import PaymentPage from '@/pages/PaymentPage';
import ConfirmationPage from '@/pages/ConfirmationPage';
import type { CartItem, OrderInfo } from '@shared/schema';

type Step = 'products' | 'info' | 'review' | 'payment' | 'confirmation';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('products');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderInfo, setOrderInfo] = useState<OrderInfo>({
    name: '',
    phone: '',
    email: '',
    method: 'pickup',
    address: '',
    deliveryDate: '',
    deliveryTime: '',
    paymentMethod: 'money',
    observations: '',
  });

  const handleRestart = () => {
    setCurrentStep('products');
    setCart([]);
    setOrderInfo({
      name: '',
      phone: '',
      email: '',
      method: 'pickup',
      address: '',
      deliveryDate: '',
      deliveryTime: '',
      paymentMethod: 'money',
      observations: '',
    });
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {currentStep === 'products' && (
          <ProductListPage 
            cart={cart}
            setCart={setCart}
            onNext={() => setCurrentStep('info')} 
          />
        )}
        {currentStep === 'info' && (
          <OrderFormPage
            cart={cart}
            orderInfo={orderInfo}
            onUpdate={setOrderInfo}
            onNext={() => setCurrentStep('review')}
            onBack={() => setCurrentStep('products')}
          />
        )}
        {currentStep === 'review' && (
          <ReviewOrderPage
            cart={cart}
            orderInfo={orderInfo}
            onNext={() => setCurrentStep('payment')}
            onBack={() => setCurrentStep('info')}
          />
        )}
        {currentStep === 'payment' && (
          <PaymentPage
            cart={cart}
            onNext={() => setCurrentStep('confirmation')}
            onBack={() => setCurrentStep('review')}
          />
        )}
        {currentStep === 'confirmation' && (
          <ConfirmationPage
            cart={cart}
            orderInfo={orderInfo}
            onRestart={handleRestart}
          />
        )}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

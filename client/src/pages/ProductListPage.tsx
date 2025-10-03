import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import CartSummary from '@/components/CartSummary';
import ProgressStepper from '@/components/ProgressStepper';
import type { Product, CartItem } from '@shared/schema';

import sourdoughImage from '@assets/generated_images/Sourdough_bread_product_photo_ea6ce81f.png';
import croissantImage from '@assets/generated_images/Croissant_product_photo_a631ade5.png';
import cinnamonRollImage from '@assets/generated_images/Cinnamon_roll_product_photo_12c14bcf.png';
import cookieImage from '@assets/generated_images/Cookie_product_photo_f24adf59.png';
import baguetteImage from '@assets/generated_images/Baguette_product_photo_7a9f833e.png';
import muffinImage from '@assets/generated_images/Muffin_product_photo_88454fb3.png';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Artisan Sourdough',
    description: 'Traditional sourdough bread with a crispy golden crust and tangy flavor',
    price: '8.99',
    imageUrl: sourdoughImage,
  },
  {
    id: '2',
    name: 'Butter Croissants',
    description: 'Flaky, buttery croissants baked fresh every morning',
    price: '4.99',
    imageUrl: croissantImage,
  },
  {
    id: '3',
    name: 'Cinnamon Rolls',
    description: 'Warm cinnamon rolls with cream cheese frosting',
    price: '6.49',
    imageUrl: cinnamonRollImage,
  },
  {
    id: '4',
    name: 'Chocolate Chip Cookies',
    description: 'Classic cookies with Belgian chocolate chips',
    price: '3.99',
    imageUrl: cookieImage,
  },
  {
    id: '5',
    name: 'French Baguette',
    description: 'Authentic French baguette with a crispy crust',
    price: '5.49',
    imageUrl: baguetteImage,
  },
  {
    id: '6',
    name: 'Blueberry Muffins',
    description: 'Moist muffins bursting with fresh blueberries',
    price: '4.49',
    imageUrl: muffinImage,
  },
];

const STEPS = [
  { id: 1, label: 'Select Items' },
  { id: 2, label: 'Your Info' },
  { id: 3, label: 'Review' },
  { id: 4, label: 'Payment' },
  { id: 5, label: 'Confirmed' },
];

interface ProductListPageProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  onNext: () => void;
}

export default function ProductListPage({ cart, setCart, onNext }: ProductListPageProps) {

  const handleAdd = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleRemove = (id: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const getQuantity = (productId: string) => {
    return cart.find((item) => item.id === productId)?.quantity || 0;
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      
      <div className="mx-auto max-w-7xl px-6 py-12">
        <ProgressStepper currentStep={1} steps={STEPS} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground" data-testid="text-menu-title">
              Our Menu
            </h2>
            <p className="mt-2 text-muted-foreground">
              Choose from our selection of freshly baked goods
            </p>
            
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              {MOCK_PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={getQuantity(product.id)}
                  onAdd={handleAdd}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-6 lg:h-fit">
            <CartSummary
              items={cart}
              onCheckout={onNext}
              showCheckoutButton={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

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
import paoDeQueijoImage from '@assets/stock_images/brazilian_cheese_bre_49aaf6d7.jpg';
import paoSalImage from '@assets/stock_images/brazilian_salt_bread_474ac15b.jpg';
import tortaImage from '@assets/stock_images/fruit_tart_torta_de__0923b959.jpg';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Pão Artesanal',
    description: 'Pão tradicional de fermentação natural com crosta crocante e sabor marcante',
    price: '8.99',
    imageUrl: sourdoughImage,
  },
  {
    id: '2',
    name: 'Croissants de Manteiga',
    description: 'Croissants folhados e amanteigados, assados frescos toda manhã',
    price: '4.99',
    imageUrl: croissantImage,
  },
  {
    id: '3',
    name: 'Rolinhos de Canela',
    description: 'Rolinhos de canela quentinhos com cobertura de cream cheese',
    price: '6.49',
    imageUrl: cinnamonRollImage,
  },
  {
    id: '4',
    name: 'Cookies de Chocolate',
    description: 'Cookies clássicos com gotas de chocolate belga',
    price: '3.99',
    imageUrl: cookieImage,
  },
  {
    id: '5',
    name: 'Baguete Francesa',
    description: 'Baguete francesa autêntica com crosta crocante',
    price: '5.49',
    imageUrl: baguetteImage,
  },
  {
    id: '6',
    name: 'Muffins de Blueberry',
    description: 'Muffins macios recheados com blueberries frescos',
    price: '4.49',
    imageUrl: muffinImage,
  },
  {
    id: '7',
    name: 'Pão de Queijo',
    description: 'Pão de queijo mineiro tradicional, quentinho e crocante por fora',
    price: '12.99',
    imageUrl: paoDeQueijoImage,
  },
  {
    id: '8',
    name: 'Pão de Sal',
    description: 'Pão francês tradicional, crocante e fresquinho',
    price: '0.75',
    imageUrl: paoSalImage,
  },
  {
    id: '9',
    name: 'Torta de Frutas',
    description: 'Torta artesanal recheada com frutas frescas da estação',
    price: '35.00',
    imageUrl: tortaImage,
  },
];

const STEPS = [
  { id: 1, label: 'Selecionar Itens' },
  { id: 2, label: 'Suas Informações' },
  { id: 3, label: 'Revisar' },
  { id: 4, label: 'Pagamento' },
  { id: 5, label: 'Confirmado' },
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
              Faça Sua Encomenda
            </h2>
            <p className="mt-2 text-muted-foreground">
              Selecione os produtos desejados e a quantidade. Garantimos qualidade e pontualidade na entrega.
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

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import type { CartItem } from '@shared/schema';

interface CartSummaryProps {
  items: CartItem[];
  onCheckout?: () => void;
  showCheckoutButton?: boolean;
}

export default function CartSummary({ items, onCheckout, showCheckoutButton = true }: CartSummaryProps) {
  const total = items.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Seu Carrinho
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground" data-testid="text-empty-cart">
            Seu carrinho está vazio
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="cart-summary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5" />
          Seu Carrinho ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm" data-testid={`cart-item-${item.id}`}>
              <span className="text-foreground">
                {item.name} × {item.quantity}
              </span>
              <span className="font-semibold text-foreground" data-testid={`cart-item-price-${item.id}`}>
                R$ {(parseFloat(item.price) * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t pt-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span data-testid="text-total">R$ {total.toFixed(2)}</span>
          </div>
        </div>
        {showCheckoutButton && (
          <Button
            className="w-full"
            size="lg"
            onClick={onCheckout}
            data-testid="button-checkout"
          >
            Ir para o Checkout
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

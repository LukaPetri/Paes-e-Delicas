import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';
import type { Product, CartItem } from '@shared/schema';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
  onRemove: (id: string) => void;
}

export default function ProductCard({ product, quantity, onAdd, onRemove }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-product-${product.id}`}>
      <div className="aspect-square overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover"
          data-testid={`img-product-${product.id}`}
        />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl font-semibold text-foreground" data-testid={`text-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground" data-testid={`text-description-${product.id}`}>
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-primary" data-testid={`text-price-${product.id}`}>
            R$ {parseFloat(product.price).toFixed(2)}
          </span>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => onRemove(product.id)}
              disabled={quantity === 0}
              data-testid={`button-remove-${product.id}`}
              aria-label={`Remove one ${product.name}`}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="min-w-8 text-center font-semibold" data-testid={`text-quantity-${product.id}`}>
              {quantity}
            </span>
            <Button
              size="icon"
              variant="default"
              onClick={() => onAdd(product)}
              data-testid={`button-add-${product.id}`}
              aria-label={`Add one ${product.name}`}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

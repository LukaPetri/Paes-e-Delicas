import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ProgressStepper from '@/components/ProgressStepper';
import { CheckCircle2, Package, Truck } from 'lucide-react';
import type { CartItem, OrderInfo } from '@shared/schema';

const STEPS = [
  { id: 1, label: 'Select Items' },
  { id: 2, label: 'Your Info' },
  { id: 3, label: 'Review' },
  { id: 4, label: 'Payment' },
  { id: 5, label: 'Confirmed' },
];

interface ConfirmationPageProps {
  cart: CartItem[];
  orderInfo: OrderInfo;
  onRestart: () => void;
}

export default function ConfirmationPage({ cart, orderInfo, onRestart }: ConfirmationPageProps) {
  const orderId = `ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <ProgressStepper currentStep={5} steps={STEPS} />

        <div className="mt-12">
          <Card className="overflow-hidden">
            <div className="bg-primary/5 p-8 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary">
                <CheckCircle2 className="h-12 w-12 text-primary-foreground" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-foreground" data-testid="text-thank-you">
                Thank You for Your Order!
              </h2>
              <p className="mt-2 text-muted-foreground">
                Your order has been successfully placed
              </p>
            </div>

            <CardContent className="space-y-6 p-8">
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-order-id">
                  {orderId}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-4 font-semibold text-foreground">Order Items</h3>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between text-sm"
                        data-testid={`confirmation-item-${item.id}`}
                      >
                        <span className="text-foreground">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-medium text-foreground">
                          ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 font-semibold text-foreground">
                    {orderInfo.method === 'pickup' ? 'Pickup' : 'Delivery'} Details
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      {orderInfo.method === 'pickup' ? (
                        <Package className="mt-0.5 h-5 w-5 text-primary" />
                      ) : (
                        <Truck className="mt-0.5 h-5 w-5 text-primary" />
                      )}
                      <div>
                        {orderInfo.method === 'pickup' ? (
                          <p className="text-foreground" data-testid="text-pickup-info">
                            We'll have your order ready for pickup at the bakery within 30 minutes.
                          </p>
                        ) : (
                          <div data-testid="text-delivery-info">
                            <p className="text-foreground">
                              Your order will be delivered to:
                            </p>
                            <p className="mt-1 font-medium text-foreground">
                              {orderInfo.address}
                            </p>
                            <p className="mt-2 text-muted-foreground">
                              Expected delivery: 45-60 minutes
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <p className="text-sm text-muted-foreground">
                  A confirmation email has been sent to{' '}
                  <span className="font-medium text-foreground">{orderInfo.email}</span>
                </p>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={onRestart}
                data-testid="button-new-order"
              >
                Place Another Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

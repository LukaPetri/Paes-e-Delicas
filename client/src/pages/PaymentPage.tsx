import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import ProgressStepper from '@/components/ProgressStepper';
import { ChevronLeft, CreditCard, Lock } from 'lucide-react';
import type { CartItem } from '@shared/schema';

const STEPS = [
  { id: 1, label: 'Select Items' },
  { id: 2, label: 'Your Info' },
  { id: 3, label: 'Review' },
  { id: 4, label: 'Payment' },
  { id: 5, label: 'Confirmed' },
];

interface PaymentPageProps {
  cart: CartItem[];
  onNext: () => void;
  onBack: () => void;
}

export default function PaymentPage({ cart, onNext, onBack }: PaymentPageProps) {
  const [card, setCard] = useState('');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);

  const handlePay = () => {
    if (!/^\d{16}$/.test(card)) {
      setError('Please enter a valid 16-digit card number');
      return;
    }
    setError('');
    setProcessing(true);
    setTimeout(() => {
      onNext();
    }, 1500);
  };

  if (processing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardContent className="p-12 text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <p className="text-lg font-medium text-foreground">Processing payment...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <ProgressStepper currentStep={4} steps={STEPS} />

        <div className="mt-12">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6"
            data-testid="button-back"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Review
          </Button>

          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-2xl flex items-center gap-2">
                <CreditCard className="h-6 w-6" />
                Payment Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-muted p-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium text-foreground">Order Total</span>
                  <span className="text-2xl font-bold text-primary" data-testid="text-payment-total">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="card">Card Number</Label>
                <div className="relative">
                  <Input
                    id="card"
                    value={card}
                    onChange={(e) => setCard(e.target.value.replace(/\D/g, ''))}
                    maxLength={16}
                    placeholder="1234 5678 9012 3456"
                    data-testid="input-card"
                    aria-invalid={!!error}
                    className="pl-10"
                  />
                  <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
                {error && (
                  <p className="text-sm text-destructive" data-testid="error-card">
                    {error}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Demo mode: Enter any 16 digits
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                <Lock className="h-4 w-4" />
                <span>Your payment information is secure and encrypted</span>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={handlePay}
                data-testid="button-pay"
              >
                Complete Payment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

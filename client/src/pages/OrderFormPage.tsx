import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import ProgressStepper from '@/components/ProgressStepper';
import CartSummary from '@/components/CartSummary';
import { orderInfoSchema, type OrderInfo, type CartItem } from '@shared/schema';
import { ChevronLeft } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Select Items' },
  { id: 2, label: 'Your Info' },
  { id: 3, label: 'Review' },
  { id: 4, label: 'Payment' },
  { id: 5, label: 'Confirmed' },
];

interface OrderFormPageProps {
  cart: CartItem[];
  orderInfo: OrderInfo;
  onUpdate: (info: OrderInfo) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function OrderFormPage({ cart, orderInfo, onUpdate, onNext, onBack }: OrderFormPageProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<OrderInfo>({
    resolver: zodResolver(orderInfoSchema),
    defaultValues: orderInfo,
  });

  const method = watch('method');

  const onSubmit = (data: OrderInfo) => {
    onUpdate(data);
    onNext();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <ProgressStepper currentStep={2} steps={STEPS} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div>
            <Button
              variant="ghost"
              onClick={onBack}
              className="mb-6"
              data-testid="button-back"
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Menu
            </Button>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Contact & Delivery Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...register('name')}
                      data-testid="input-name"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive" data-testid="error-name">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      data-testid="input-phone"
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && (
                      <p className="text-sm text-destructive" data-testid="error-phone">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register('email')}
                      data-testid="input-email"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive" data-testid="error-email">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label>Order Method *</Label>
                    <RadioGroup
                      defaultValue={orderInfo.method}
                      onValueChange={(value) => register('method').onChange({ target: { value } })}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pickup" id="pickup" data-testid="radio-pickup" />
                        <Label htmlFor="pickup" className="font-normal">
                          Pickup at Bakery
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="delivery" id="delivery" data-testid="radio-delivery" />
                        <Label htmlFor="delivery" className="font-normal">
                          Home Delivery
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {method === 'delivery' && (
                    <div className="space-y-2">
                      <Label htmlFor="address">Delivery Address *</Label>
                      <Input
                        id="address"
                        {...register('address')}
                        placeholder="Enter your delivery address"
                        data-testid="input-address"
                        aria-invalid={!!errors.address}
                      />
                      {errors.address && (
                        <p className="text-sm text-destructive" data-testid="error-address">
                          {errors.address.message}
                        </p>
                      )}
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" data-testid="button-next">
                    Continue to Review
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:sticky lg:top-6 lg:h-fit">
            <CartSummary items={cart} showCheckoutButton={false} />
          </div>
        </div>
      </div>
    </div>
  );
}

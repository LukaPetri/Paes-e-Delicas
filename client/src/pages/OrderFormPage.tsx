import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ProgressStepper from '@/components/ProgressStepper';
import CartSummary from '@/components/CartSummary';
import { orderInfoSchema, type OrderInfo, type CartItem } from '@shared/schema';
import { ChevronLeft } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Selecionar Itens' },
  { id: 2, label: 'Suas Informações' },
  { id: 3, label: 'Revisar' },
  { id: 4, label: 'Pagamento' },
  { id: 5, label: 'Confirmado' },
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
              Voltar ao Cardápio
            </Button>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Informações de Contato e Entrega</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo *</Label>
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
                    <Label htmlFor="phone">Telefone *</Label>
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
                    <Label htmlFor="email">E-mail *</Label>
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
                    <Label>Método de Pedido *</Label>
                    <RadioGroup
                      defaultValue={orderInfo.method}
                      onValueChange={(value) => register('method').onChange({ target: { value } })}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pickup" id="pickup" data-testid="radio-pickup" />
                        <Label htmlFor="pickup" className="font-normal">
                          Retirar na Loja (Pães e Delícias)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="delivery" id="delivery" data-testid="radio-delivery" />
                        <Label htmlFor="delivery" className="font-normal">
                          Entrega em Domicílio
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {method === 'delivery' && (
                    <div className="space-y-2">
                      <Label htmlFor="address">Endereço de Entrega *</Label>
                      <Input
                        id="address"
                        {...register('address')}
                        placeholder="Digite seu endereço de entrega"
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

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="deliveryDate">Data de {method === 'delivery' ? 'Entrega' : 'Retirada'} *</Label>
                      <Input
                        id="deliveryDate"
                        type="date"
                        {...register('deliveryDate')}
                        data-testid="input-delivery-date"
                        aria-invalid={!!errors.deliveryDate}
                        min={new Date().toISOString().split('T')[0]}
                      />
                      {errors.deliveryDate && (
                        <p className="text-sm text-destructive" data-testid="error-delivery-date">
                          {errors.deliveryDate.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="deliveryTime">Horário de {method === 'delivery' ? 'Entrega' : 'Retirada'} *</Label>
                      <Input
                        id="deliveryTime"
                        type="time"
                        {...register('deliveryTime')}
                        data-testid="input-delivery-time"
                        aria-invalid={!!errors.deliveryTime}
                      />
                      {errors.deliveryTime && (
                        <p className="text-sm text-destructive" data-testid="error-delivery-time">
                          {errors.deliveryTime.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">Forma de Pagamento *</Label>
                    <Select
                      defaultValue={orderInfo.paymentMethod}
                      onValueChange={(value) => register('paymentMethod').onChange({ target: { value } })}
                    >
                      <SelectTrigger id="paymentMethod" data-testid="select-payment-method">
                        <SelectValue placeholder="Selecione a forma de pagamento" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="money">Dinheiro</SelectItem>
                        <SelectItem value="debit">Cartão de Débito</SelectItem>
                        <SelectItem value="credit">Cartão de Crédito</SelectItem>
                        <SelectItem value="pix">PIX</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.paymentMethod && (
                      <p className="text-sm text-destructive" data-testid="error-payment-method">
                        {errors.paymentMethod.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="observations">Observações (opcional)</Label>
                    <Textarea
                      id="observations"
                      {...register('observations')}
                      placeholder="Instruções especiais, preferências, alergias, etc."
                      data-testid="input-observations"
                      rows={4}
                    />
                    {errors.observations && (
                      <p className="text-sm text-destructive" data-testid="error-observations">
                        {errors.observations.message}
                      </p>
                    )}
                  </div>

                  <Button type="submit" size="lg" className="w-full" data-testid="button-next">
                    Continuar para Revisão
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

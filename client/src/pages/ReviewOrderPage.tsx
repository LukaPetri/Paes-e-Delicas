import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ProgressStepper from '@/components/ProgressStepper';
import { ChevronLeft } from 'lucide-react';
import type { CartItem, OrderInfo } from '@shared/schema';

const STEPS = [
  { id: 1, label: 'Selecionar Itens' },
  { id: 2, label: 'Suas Informações' },
  { id: 3, label: 'Revisar' },
  { id: 4, label: 'Pagamento' },
  { id: 5, label: 'Confirmado' },
];

interface ReviewOrderPageProps {
  cart: CartItem[];
  orderInfo: OrderInfo;
  onNext: () => void;
  onBack: () => void;
}

export default function ReviewOrderPage({ cart, orderInfo, onNext, onBack }: ReviewOrderPageProps) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <ProgressStepper currentStep={3} steps={STEPS} />

        <div className="mt-12">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6"
            data-testid="button-back"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Voltar às Informações
          </Button>

          <h2 className="font-serif text-3xl font-bold text-foreground mb-8" data-testid="text-review-title">
            Revise Seu Pedido
          </h2>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Itens do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between border-b pb-3 last:border-0"
                    data-testid={`review-item-${item.id}`}
                  >
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Quantidade: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-foreground" data-testid={`review-item-price-${item.id}`}>
                      R$ {(parseFloat(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span data-testid="text-review-total">R$ {total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Informações de Contato e Entrega</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div data-testid="review-contact-name">
                  <p className="text-sm text-muted-foreground">Nome</p>
                  <p className="font-medium text-foreground">{orderInfo.name}</p>
                </div>
                <div data-testid="review-contact-phone">
                  <p className="text-sm text-muted-foreground">Telefone</p>
                  <p className="font-medium text-foreground">{orderInfo.phone}</p>
                </div>
                <div data-testid="review-contact-email">
                  <p className="text-sm text-muted-foreground">E-mail</p>
                  <p className="font-medium text-foreground">{orderInfo.email}</p>
                </div>
                <div data-testid="review-contact-method">
                  <p className="text-sm text-muted-foreground">Método de Pedido</p>
                  <p className="font-medium text-foreground">
                    {orderInfo.method === 'pickup' ? 'Retirar na Loja' : 'Entrega em Domicílio'}
                  </p>
                </div>
                {orderInfo.method === 'delivery' && orderInfo.address && (
                  <div data-testid="review-contact-address">
                    <p className="text-sm text-muted-foreground">Endereço de Entrega</p>
                    <p className="font-medium text-foreground">{orderInfo.address}</p>
                  </div>
                )}
                <div data-testid="review-delivery-date">
                  <p className="text-sm text-muted-foreground">
                    Data de {orderInfo.method === 'pickup' ? 'Retirada' : 'Entrega'}
                  </p>
                  <p className="font-medium text-foreground">
                    {new Date(orderInfo.deliveryDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div data-testid="review-delivery-time">
                  <p className="text-sm text-muted-foreground">
                    Horário de {orderInfo.method === 'pickup' ? 'Retirada' : 'Entrega'}
                  </p>
                  <p className="font-medium text-foreground">{orderInfo.deliveryTime}</p>
                </div>
                <div data-testid="review-payment-method">
                  <p className="text-sm text-muted-foreground">Forma de Pagamento</p>
                  <p className="font-medium text-foreground">
                    {orderInfo.paymentMethod === 'money' && 'Dinheiro'}
                    {orderInfo.paymentMethod === 'debit' && 'Cartão de Débito'}
                    {orderInfo.paymentMethod === 'credit' && 'Cartão de Crédito'}
                    {orderInfo.paymentMethod === 'pix' && 'PIX'}
                  </p>
                </div>
                {orderInfo.observations && (
                  <div data-testid="review-observations">
                    <p className="text-sm text-muted-foreground">Observações</p>
                    <p className="font-medium text-foreground">{orderInfo.observations}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 flex justify-end">
            <Button size="lg" onClick={onNext} data-testid="button-next">
              Ir para Pagamento
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ProgressStepper from '@/components/ProgressStepper';
import { CheckCircle2, Package, Truck } from 'lucide-react';
import type { CartItem, OrderInfo } from '@shared/schema';

const STEPS = [
  { id: 1, label: 'Selecionar Itens' },
  { id: 2, label: 'Suas Informações' },
  { id: 3, label: 'Revisar' },
  { id: 4, label: 'Pagamento' },
  { id: 5, label: 'Confirmado' },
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
                Obrigado pelo Seu Pedido!
              </h2>
              <p className="mt-2 text-muted-foreground">
                Seu pedido foi realizado com sucesso
              </p>
            </div>

            <CardContent className="space-y-6 p-8">
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm text-muted-foreground">Número do Pedido</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-order-id">
                  {orderId}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-4 font-semibold text-foreground">Itens do Pedido</h3>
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
                          R$ {(parseFloat(item.price) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 font-semibold text-foreground">
                    Detalhes da {orderInfo.method === 'pickup' ? 'Retirada' : 'Entrega'}
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      {orderInfo.method === 'pickup' ? (
                        <Package className="mt-0.5 h-5 w-5 text-primary" />
                      ) : (
                        <Truck className="mt-0.5 h-5 w-5 text-primary" />
                      )}
                      <div className="flex-1">
                        {orderInfo.method === 'pickup' ? (
                          <div data-testid="text-pickup-info">
                            <p className="text-foreground font-medium">
                              Pães e Delícias
                            </p>
                            <p className="mt-1 text-muted-foreground">
                              Data: {new Date(orderInfo.deliveryDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                            </p>
                            <p className="text-muted-foreground">
                              Horário: {orderInfo.deliveryTime}
                            </p>
                            <p className="mt-2 text-foreground">
                              Você receberá uma notificação quando seu pedido estiver pronto.
                            </p>
                          </div>
                        ) : (
                          <div data-testid="text-delivery-info">
                            <p className="text-foreground font-medium">
                              {orderInfo.address}
                            </p>
                            <p className="mt-1 text-muted-foreground">
                              Data: {new Date(orderInfo.deliveryDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                            </p>
                            <p className="text-muted-foreground">
                              Horário previsto: {orderInfo.deliveryTime}
                            </p>
                            <p className="mt-2 text-foreground">
                              Você receberá atualizações sobre o status da produção e entrega por e-mail.
                            </p>
                          </div>
                        )}
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-sm text-muted-foreground">Forma de Pagamento</p>
                          <p className="font-medium text-foreground">
                            {orderInfo.paymentMethod === 'money' && 'Dinheiro'}
                            {orderInfo.paymentMethod === 'debit' && 'Cartão de Débito'}
                            {orderInfo.paymentMethod === 'credit' && 'Cartão de Crédito'}
                            {orderInfo.paymentMethod === 'pix' && 'PIX'}
                          </p>
                        </div>
                        {orderInfo.observations && (
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-sm text-muted-foreground">Observações</p>
                            <p className="text-foreground">{orderInfo.observations}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <p className="text-sm text-muted-foreground">
                  Um e-mail de confirmação foi enviado para{' '}
                  <span className="font-medium text-foreground">{orderInfo.email}</span>
                </p>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={onRestart}
                data-testid="button-new-order"
              >
                Fazer Outro Pedido
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

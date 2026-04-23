import { useState } from 'react';
import { OrderPlaced } from './components/OrderPlaced';
import { PendingPaymentPix } from './components/PendingPaymentPix';
import { PendingPaymentCard } from './components/PendingPaymentCard';
import { PaymentConfirmed } from './components/PaymentConfirmed';
import { InSeparation } from './components/InSeparation';
import { Invoiced } from './components/Invoiced';
import { OrderShipped } from './components/OrderShipped';
import { InTransit } from './components/InTransit';
import { OrderDelivered } from './components/OrderDelivered';
import { OrderCancelled } from './components/OrderCancelled';
import { WelcomeEmail } from './components/WelcomeEmail';
import { ReviewRequest } from './components/ReviewRequest';
import { AbandonedCart } from './components/AbandonedCart';
import { PasswordReset } from './components/PasswordReset';
import logoQvestido from "../imports/QVESTIDO_Prancheta_1.png";

const templates = [
  { id: 'order-placed', name: 'Pedido Realizado', component: OrderPlaced },
  { id: 'pending-payment-pix', name: 'Aguardando Pagamento - PIX', component: PendingPaymentPix },
  { id: 'pending-payment-card', name: 'Aguardando Pagamento - Cartão', component: PendingPaymentCard },
  { id: 'payment-confirmed', name: 'Pago / Aprovado', component: PaymentConfirmed },
  { id: 'in-separation', name: 'Em Separação', component: InSeparation },
  { id: 'invoiced', name: 'Faturado', component: Invoiced },
  { id: 'order-shipped', name: 'Enviado', component: OrderShipped },
  { id: 'in-transit', name: 'Em Trânsito', component: InTransit },
  { id: 'order-delivered', name: 'Entregue', component: OrderDelivered },
  { id: 'order-cancelled', name: 'Cancelado', component: OrderCancelled },
  { id: 'welcome', name: 'Boas-vindas', component: WelcomeEmail },
  { id: 'review-request', name: 'Solicitação de Avaliação', component: ReviewRequest },
  { id: 'abandoned-cart', name: 'Carrinho Abandonado', component: AbandonedCart },
  { id: 'password-reset', name: 'Recuperação de Senha', component: PasswordReset },
];

export default function App() {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0].id);
  const CurrentTemplate = templates.find(t => t.id === selectedTemplate)?.component || OrderConfirmed;

  return (
    <div className="size-full bg-neutral-50">
      <div className="max-w-7xl mx-auto p-8">
        <div className="mb-8 flex items-center gap-4">
          <img src={logoQvestido} alt="QVESTIDO" className="h-16" />
          <div className="border-l border-neutral-300 pl-4">
            <h1 className="mb-1">Templates de Email Transacional</h1>
            <p className="text-neutral-600 text-sm">Coleção completa para e-commerce</p>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="w-64 flex-shrink-0">
            <div className="bg-white border border-neutral-200 rounded-sm p-4 sticky top-8">
              <h3 className="mb-4 text-neutral-900 text-sm uppercase tracking-wider">Templates</h3>
              <nav className="space-y-1">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                      selectedTemplate === template.id
                        ? 'bg-black text-white'
                        : 'text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    {template.name}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white border border-neutral-200 rounded-sm p-8">
              <CurrentTemplate />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
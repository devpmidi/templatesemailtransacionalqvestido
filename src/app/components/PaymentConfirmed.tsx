import { CreditCard, CheckCircle } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function PaymentConfirmed() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img
          src={logoQvestido}
          alt="QVESTIDO"
          className="h-20 mx-auto mb-8"
        />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <CheckCircle className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">
          Pagamento Aprovado
        </h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Recebemos seu pagamento com sucesso. Seu pedido está
          sendo processado.
        </p>
      </div>

      <div className="border-2 border-black p-6 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <CreditCard className="w-6 h-6 text-black" />
          <div className="flex-1">
            <p className="tracking-wide mb-1">
              Transação Aprovada
            </p>
            <p className="text-xs text-neutral-500">
              21 de Abril, 2026 às 14:35
            </p>
          </div>
          <div className="text-right">
            <p className="tracking-wide">R$ 889,80</p>
          </div>
        </div>
        <div className="bg-neutral-50 p-6">
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
                Método de Pagamento
              </p>
              <p className="tracking-wide">Cartão de Crédito</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
                Parcelas
              </p>
              <p className="tracking-wide">3x de R$ 296,60</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
                ID da Transação
              </p>
              <p className="font-mono text-xs">TXN-987654321</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
                Autorização
              </p>
              <p className="font-mono text-xs">AUTH-123456</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">
          Detalhes do Pedido #12345678
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">
              Subtotal (2 itens)
            </span>
            <span>R$ 939,80</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Frete</span>
            <span>11,99</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Desconto</span>
            <span>- R$ 50,00</span>
          </div>
          <div className="border-t border-neutral-900 pt-3 mt-3">
            <div className="flex justify-between">
              <span className="tracking-wide">Total Pago</span>
              <span className="tracking-wide">R$ 901,79</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">
          Próximos Passos
        </h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-6 h-6 bg-black text-white flex items-center justify-center flex-shrink-0 text-xs">
              1
            </div>
            <div>
              <p className="tracking-wide mb-1">
                Preparação do Pedido
              </p>
              <p className="text-xs text-neutral-600">
                Estamos separando seus itens
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 border border-neutral-300 text-neutral-400 flex items-center justify-center flex-shrink-0 text-xs">
              2
            </div>
            <div>
              <p className="tracking-wide text-neutral-600 mb-1">
                Envio
              </p>
              <p className="text-xs text-neutral-500">
                Em breve você receberá o código de rastreamento
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 border border-neutral-300 text-neutral-400 flex items-center justify-center flex-shrink-0 text-xs">
              3
            </div>
            <div>
              <p className="tracking-wide text-neutral-600 mb-1">
                Entrega
              </p>
              <p className="text-xs text-neutral-500">
                Previsão: 25 a 28 de Abril
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="border border-neutral-200 p-6">
          <h3 className="mb-3 text-xs uppercase tracking-widest">
            Endereço de Entrega
          </h3>
          <p className="text-sm text-neutral-600">
            Maria Santos
          </p>
          <p className="text-sm text-neutral-600">
            Rua Oscar Freire, 500
          </p>
          <p className="text-sm text-neutral-600">
            São Paulo - SP
          </p>
        </div>
        <div className="border border-neutral-200 p-6">
          <h3 className="mb-3 text-xs uppercase tracking-widest">
            Nota Fiscal
          </h3>
          <p className="text-xs text-neutral-600 mb-3">
            A nota fiscal será enviada por email em até 48 horas
          </p>
          <button className="text-black hover:underline text-xs">
            Dados Fiscais
          </button>
        </div>
      </div>

      <div className="text-center">
        <button className="bg-black text-white px-10 py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors mb-6">
          Ver Meus Pedidos
        </button>
        <p className="text-xs text-neutral-500">
          Precisa de ajuda?{" "}
          <a href="#" className="text-black hover:underline">
            Fale Conosco
          </a>
        </p>
      </div>
    </div>
  );
}
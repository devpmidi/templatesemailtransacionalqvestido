import { XCircle, Info } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function OrderCancelled() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <XCircle className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Pedido Cancelado</h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Seu pedido foi cancelado conforme solicitado.
        </p>
      </div>

      <div className="border-2 border-black p-6 mb-8">
        <div className="flex justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Número do Pedido</p>
            <p className="tracking-wide">#12345678</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Data do Cancelamento</p>
            <p className="tracking-wide">21 de Abril, 2026</p>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Motivo do Cancelamento</h3>
        <p className="text-sm text-neutral-600">
          Cancelamento solicitado pelo cliente - Desistência da compra
        </p>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Informações sobre Reembolso</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-600">Valor do Pedido</span>
            <span>R$ 889,80</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Status do Pagamento</span>
            <span>Não processado</span>
          </div>
          <div className="border-t border-neutral-200 pt-3 mt-3">
            <div className="flex items-start gap-3">
              <Info className="w-4 h-4 text-black mt-0.5 flex-shrink-0" />
              <p className="text-xs text-neutral-600">
                Como o pagamento ainda não havia sido processado, não há valores a reembolsar. Nenhuma cobrança foi realizada.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-neutral-900 text-white p-8 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Sentiremos Sua Falta</h3>
        <p className="text-sm text-neutral-300 mb-6">
          Lamentamos que você tenha cancelado seu pedido. Estamos sempre trabalhando para melhorar sua experiência de compra.
        </p>
        <button className="bg-white text-black px-8 py-3 text-xs uppercase tracking-widest hover:bg-neutral-100 transition-colors">
          Ver Nova Coleção
        </button>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Gostaria de Compartilhar o Motivo?</h3>
        <p className="text-xs text-neutral-600 mb-4">
          Sua opinião é muito importante para nós. Nos ajude a melhorar.
        </p>
        <button className="border border-black px-8 py-3 text-xs uppercase tracking-widest hover:bg-neutral-50 transition-colors">
          Enviar Feedback
        </button>
      </div>

      <div className="text-center">
        <p className="text-xs text-neutral-500">
          Dúvidas sobre o cancelamento?{" "}
          <a href="#" className="text-black hover:underline">
            Fale Conosco
          </a>
        </p>
      </div>
    </div>
  );
}

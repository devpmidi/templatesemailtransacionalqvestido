import { CheckCircle } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function OrderPlaced() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <CheckCircle className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Pedido Realizado</h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Obrigado pela sua compra. Seu pedido foi registrado com sucesso.
        </p>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <div className="flex justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Número do Pedido</p>
            <p className="tracking-wide">#12345678</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Data</p>
            <p className="tracking-wide">21 de Abril, 2026</p>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Resumo do Pedido</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Subtotal (2 itens)</span>
            <span>R$ 939,80</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Frete</span>
            <span>Grátis</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Desconto</span>
            <span>- R$ 50,00</span>
          </div>
          <div className="border-t border-neutral-900 pt-3 mt-3">
            <div className="flex justify-between">
              <span className="tracking-wide">Total</span>
              <span className="tracking-wide">R$ 889,80</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Próximos Passos</h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-6 h-6 bg-black text-white flex items-center justify-center flex-shrink-0 text-xs">1</div>
            <div>
              <p className="tracking-wide mb-1">Aguardando Confirmação de Pagamento</p>
              <p className="text-xs text-neutral-600">Em breve você receberá a confirmação</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 border border-neutral-300 text-neutral-400 flex items-center justify-center flex-shrink-0 text-xs">2</div>
            <div>
              <p className="tracking-wide text-neutral-600 mb-1">Preparação e Envio</p>
              <p className="text-xs text-neutral-500">Após confirmação do pagamento</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button className="bg-black text-white px-10 py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors mb-6">
          Acompanhar Pedido
        </button>
        <p className="text-xs text-neutral-500">
          Dúvidas? Entre em contato conosco em{" "}
          <a href="mailto:contato@qvestido.com" className="text-black hover:underline">
            contato@qvestido.com
          </a>
        </p>
      </div>
    </div>
  );
}

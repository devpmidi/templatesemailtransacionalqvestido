import { ShoppingCart, Clock, Tag } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function AbandonedCart() {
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
          <ShoppingCart className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">
          Você Esqueceu Algo
        </h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Os itens no seu carrinho estão te esperando. Complete
          sua compra agora.
        </p>
      </div>

      <div className="mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">
          Itens no Seu Carrinho
        </h3>
        <div className="space-y-4">
          <div className="flex gap-4 pb-4 border-b border-neutral-200">
            <div className="w-20 h-20 bg-neutral-100"></div>
            <div className="flex-1">
              <p className="tracking-wide mb-1">
                Vestido Minimalista
              </p>
              <p className="text-xs text-neutral-500">
                Tamanho: M | Cor: Preto
              </p>
              <p className="text-xs text-neutral-500">
                Quantidade: 1
              </p>
            </div>
            <div className="text-right">
              <p className="tracking-wide">R$ 389,90</p>
            </div>
          </div>
          <div className="flex gap-4 pb-4 border-b border-neutral-200">
            <div className="w-20 h-20 bg-neutral-100"></div>
            <div className="flex-1">
              <p className="tracking-wide mb-1">
                Blazer Estruturado
              </p>
              <p className="text-xs text-neutral-500">
                Tamanho: P | Cor: Branco
              </p>
              <p className="text-xs text-neutral-500">
                Quantidade: 1
              </p>
            </div>
            <div className="text-right">
              <p className="tracking-wide">R$ 549,90</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Subtotal</span>
            <span>R$ 939,80</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Frete</span>
            <span>11,99</span>
          </div>
          <div className="border-t border-neutral-900 pt-3 mt-3">
            <div className="flex justify-between">
              <span className="tracking-wide">Total</span>
              <span className="tracking-wide">R$ 951,79</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mb-8">
        <button className="w-full bg-black text-white py-4 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors mb-4">
          Finalizar Compra Agora
        </button>
        <button className="text-neutral-600 hover:text-black text-xs tracking-wider">
          Ver Carrinho Completo
        </button>
      </div>

      <div className="grid grid-cols-3 gap-px bg-neutral-200">
        <div className="bg-white p-6 text-center">
          <p className="text-xs uppercase tracking-widest text-neutral-600">
            Pagamento Seguro
          </p>
        </div>
        <div className="bg-white p-6 text-center">
          <p className="text-xs uppercase tracking-widest text-neutral-600">
            Frete Fixo
          </p>
        </div>
        <div className="bg-white p-6 text-center">
          <p className="text-xs uppercase tracking-widest text-neutral-600">
            Troca em 7 dias corridos após recebimento
          </p>
        </div>
      </div>
    </div>
  );
}
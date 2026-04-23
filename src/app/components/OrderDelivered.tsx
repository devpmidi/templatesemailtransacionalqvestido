import { CheckCircle2, Star, Package } from 'lucide-react';
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function OrderDelivered() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <CheckCircle2 className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Pedido Entregue</h1>
        <p className="text-neutral-600 text-sm tracking-wide">Seu pedido foi entregue com sucesso. Esperamos que você aproveite!</p>
      </div>

      <div className="border-2 border-black p-6 mb-8">
        <div className="text-center">
          <p className="tracking-wide mb-2">Entrega Confirmada</p>
          <p className="text-xs text-neutral-500 mb-1">25 de Abril, 2026 às 15:42</p>
          <p className="text-xs text-neutral-500">Recebido por: Maria Santos</p>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Itens Entregues</h3>
        <div className="space-y-4">
          <div className="flex gap-4 pb-4 border-b border-neutral-200">
            <div className="w-20 h-20 bg-neutral-100 flex items-center justify-center">
              <Package className="w-6 h-6 text-neutral-400" />
            </div>
            <div className="flex-1">
              <p className="tracking-wide mb-1">Vestido Minimalista</p>
              <p className="text-xs text-neutral-500">Tamanho: M | Cor: Preto</p>
              <p className="text-xs text-neutral-500">Quantidade: 1</p>
            </div>
            <div className="text-right">
              <p className="tracking-wide">R$ 389,90</p>
            </div>
          </div>
          <div className="flex gap-4 pb-4 border-b border-neutral-200">
            <div className="w-20 h-20 bg-neutral-100 flex items-center justify-center">
              <Package className="w-6 h-6 text-neutral-400" />
            </div>
            <div className="flex-1">
              <p className="tracking-wide mb-1">Blazer Estruturado</p>
              <p className="text-xs text-neutral-500">Tamanho: P | Cor: Branco</p>
              <p className="text-xs text-neutral-500">Quantidade: 1</p>
            </div>
            <div className="text-right">
              <p className="tracking-wide">R$ 549,90</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-8 mb-8 text-center">
        <div className="flex justify-center gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-6 h-6 text-black" />
          ))}
        </div>
        <h3 className="mb-2 tracking-wide">O que você achou da sua compra?</h3>
        <p className="text-xs text-neutral-600 mb-6">
          Sua opinião é muito importante para nós e ajuda outros clientes
        </p>
        <button className="bg-black text-white px-10 py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
          Avaliar Produtos
        </button>
      </div>

      <div className="mb-8">
        <div className="border border-neutral-200 p-6 text-center">
          <p className="text-xs text-neutral-500 mb-2">Pedido #12345678</p>
          <button className="text-black hover:underline text-sm">
            Ver Detalhes
          </button>
        </div>
      </div>
    </div>
  );
}

import { Package } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function InSeparation() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <Package className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Pedido em Separação</h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Estamos separando seus itens com cuidado para envio.
        </p>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <div className="flex justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Pedido</p>
            <p className="tracking-wide">#12345678</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Status</p>
            <p className="tracking-wide">Em Separação</p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Itens do Pedido</h3>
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
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Próximos Passos</h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-3 h-3 bg-black mt-2"></div>
            <div>
              <p className="tracking-wide mb-1">Separação dos Itens</p>
              <p className="text-xs text-neutral-600">Em andamento</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-3 h-3 border-2 border-neutral-300 mt-2"></div>
            <div>
              <p className="tracking-wide text-neutral-600 mb-1">Emissão da Nota Fiscal</p>
              <p className="text-xs text-neutral-500">Aguardando</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-3 h-3 border-2 border-neutral-300 mt-2"></div>
            <div>
              <p className="tracking-wide text-neutral-600 mb-1">Envio</p>
              <p className="text-xs text-neutral-500">Aguardando</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs text-neutral-500">
          Previsão de envio: 22 de Abril, 2026
        </p>
      </div>
    </div>
  );
}

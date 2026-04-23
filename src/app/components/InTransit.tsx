import { Truck, MapPin } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function InTransit() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <Truck className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Pedido em Trânsito</h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Seu pedido está a caminho. Acompanhe a entrega em tempo real.
        </p>
      </div>

      <div className="border-2 border-black p-8 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-5 h-5 text-black" />
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Código de Rastreamento</p>
            <p className="text-lg font-mono tracking-wider">BR123456789BR</p>
          </div>
        </div>
        <button className="w-full bg-black text-white py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
          Rastrear Encomenda
        </button>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Última Atualização</h3>
        <div className="mb-4">
          <p className="tracking-wide mb-2">Em trânsito para o endereço de entrega</p>
          <p className="text-xs text-neutral-500">23 de Abril, 2026 - 10:42</p>
          <p className="text-xs text-neutral-500">Centro de Distribuição - Guarulhos, SP</p>
        </div>
        <div className="mt-6 pt-6 border-t border-neutral-200">
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-neutral-600" />
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Entrega Prevista</p>
              <p className="text-sm">25 a 26 de Abril, 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Histórico de Movimentação</h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-black"></div>
              <div className="w-px h-full bg-black my-2"></div>
            </div>
            <div className="pb-4">
              <p className="tracking-wide mb-1">Em trânsito</p>
              <p className="text-xs text-neutral-500">23 de Abril, 2026 - 10:42</p>
              <p className="text-xs text-neutral-500">Centro de Distribuição - Guarulhos</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-black"></div>
              <div className="w-px h-full bg-black my-2"></div>
            </div>
            <div className="pb-4">
              <p className="tracking-wide mb-1">Saiu para Distribuição</p>
              <p className="text-xs text-neutral-500">22 de Abril, 2026 - 16:20</p>
              <p className="text-xs text-neutral-500">Centro de Distribuição - São Paulo</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-black"></div>
            </div>
            <div>
              <p className="tracking-wide mb-1">Pedido Despachado</p>
              <p className="text-xs text-neutral-500">21 de Abril, 2026 - 14:30</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs text-neutral-500">
          Precisa de ajuda?{" "}
          <a href="#" className="text-black hover:underline">
            Central de Ajuda
          </a>
        </p>
      </div>
    </div>
  );
}

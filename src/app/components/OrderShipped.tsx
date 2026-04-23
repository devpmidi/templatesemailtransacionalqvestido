import { Truck, MapPin, Clock } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function OrderShipped() {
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
          <Truck className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">
          Pedido Enviado
        </h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Seu pedido foi postado e em breve estará a caminho.
        </p>
      </div>

      <div className="border-2 border-black p-8 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-5 h-5 text-black" />
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
              Código de Rastreamento
            </p>
            <p className="text-lg font-mono tracking-wider">
              BR123456789BR
            </p>
          </div>
        </div>
        <button className="w-full bg-black text-white py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
          Rastrear Encomenda
        </button>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <div className="flex items-start gap-4 mb-6">
          <Clock className="w-5 h-5 text-neutral-600 mt-1" />
          <div>
            <p className="text-xs uppercase tracking-widest mb-1">
              Previsão de Entrega
            </p>
            <p className="text-sm text-neutral-600">
              25 a 28 de Abril, 2026
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <MapPin className="w-5 h-5 text-neutral-600 mt-1" />
          <div>
            <p className="text-xs uppercase tracking-widest mb-1">
              Endereço de Entrega
            </p>
            <p className="text-sm text-neutral-600">
              Rua Oscar Freire, 500
            </p>
            <p className="text-sm text-neutral-600">
              São Paulo - SP, CEP: 01426-000
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">
          Status da Entrega
        </h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-black"></div>
              <div className="w-px h-full bg-black my-2"></div>
            </div>
            <div className="pb-4">
              <p className="tracking-wide mb-1">
                Pedido Despachado
              </p>
              <p className="text-xs text-neutral-500">
                21 de Abril, 2026 - 14:30
              </p>
              <p className="text-xs text-neutral-500">
                Centro de Distribuição - São Paulo
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 bg-black"></div>
              <div className="w-px h-full bg-black my-2"></div>
            </div>
            <div className="pb-4">
              <p className="tracking-wide mb-1">
                Pedido Confirmado
              </p>
              <p className="text-xs text-neutral-500">
                21 de Abril, 2026 - 10:15
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 border-2 border-neutral-300"></div>
            </div>
            <div>
              <p className="tracking-wide text-neutral-400 mb-1">
                Em Trânsito
              </p>
              <p className="text-xs text-neutral-400">
                Aguardando atualização
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">
          Resumo do Pedido #12345678
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">2 itens</span>
            <span>R$ 939,80</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Frete</span>
            <span>11,44</span>
          </div>
          <div className="border-t border-neutral-900 pt-3 mt-3">
            <div className="flex justify-between">
              <span className="tracking-wide">Total</span>
              <span className="tracking-wide">R$ 951,79</span>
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
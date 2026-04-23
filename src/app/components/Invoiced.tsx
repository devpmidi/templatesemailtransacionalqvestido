import { FileText } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function Invoiced() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <FileText className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Pedido Faturado</h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Nota fiscal emitida. Seu pedido está pronto para envio.
        </p>
      </div>

      <div className="border-2 border-black p-8 mb-8">
        <div className="text-center mb-6">
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">
            Nota Fiscal Eletrônica
          </p>
          <p className="text-2xl font-mono tracking-wider mb-6">
            NF-e 12345
          </p>
          <p className="text-xs text-neutral-600 mb-6">
            Emitida em 21 de Abril, 2026
          </p>
          <button className="bg-black text-white px-10 py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
            Download NF-e (PDF)
          </button>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Dados da Nota Fiscal</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-600">Número</span>
            <span>12345</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Série</span>
            <span>1</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Chave de Acesso</span>
            <span className="font-mono text-xs">1234 5678 9012 3456 7890</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Valor Total</span>
            <span>R$ 889,80</span>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <div className="flex justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Pedido</p>
            <p className="tracking-wide">#12345678</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Previsão de Envio</p>
            <p className="tracking-wide">22 de Abril</p>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Próximo Passo</h3>
        <p className="text-sm text-neutral-600">
          Seu pedido será despachado em breve. Você receberá o código de rastreamento por email assim que o envio for realizado.
        </p>
      </div>

      <div className="text-center">
        <p className="text-xs text-neutral-500">
          Dúvidas sobre a nota fiscal?{" "}
          <a href="#" className="text-black hover:underline">
            Fale Conosco
          </a>
        </p>
      </div>
    </div>
  );
}

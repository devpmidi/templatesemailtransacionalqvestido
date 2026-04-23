import { Clock, Copy } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function PendingPaymentPix() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <Clock className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Aguardando Pagamento</h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          Finalize o pagamento via PIX para confirmar seu pedido.
        </p>
      </div>

      <div className="border-2 border-black p-8 mb-8">
        <div className="text-center mb-6">
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
            Pedido #12345678
          </p>
          <p className="tracking-wide mb-6">Pagamento via PIX</p>

          <div className="bg-neutral-50 p-8 mb-6">
            <div className="w-48 h-48 bg-white border-2 border-black mx-auto mb-6 flex items-center justify-center">
              <div className="text-center">
                <p className="text-xs text-neutral-400">[QR Code PIX]</p>
              </div>
            </div>
            <p className="text-xs text-neutral-600 mb-4">
              Escaneie o QR Code com o aplicativo do seu banco
            </p>
          </div>

          <div className="mb-6">
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Ou copie o código PIX
            </p>
            <div className="bg-neutral-50 border border-neutral-300 p-4 mb-4">
              <p className="font-mono text-xs break-all text-neutral-600 mb-4">
                00020126580014br.gov.bcb.pix01364d6c8c7b-5e4f-4a3b-9c2d-1e8f7a6b5c4d520400005303986540589.805802BR5913QVESTIDO LTDA6009SAO PAULO62070503***63041D3E
              </p>
            </div>
            <button className="flex items-center gap-2 mx-auto bg-black text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
              <Copy className="w-4 h-4" />
              Copiar Código PIX
            </button>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Valor a Pagar</h3>
        <div className="text-center mb-6">
          <p className="text-3xl tracking-wide mb-2">R$ 889,80</p>
        </div>
        <div className="bg-neutral-50 p-4">
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-black mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs tracking-wide mb-1">Pagamento Instantâneo</p>
              <p className="text-xs text-neutral-600">
                Após o pagamento, você receberá a confirmação em alguns minutos
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Como Pagar</h3>
        <div className="space-y-3 text-xs text-neutral-600">
          <div className="flex gap-3">
            <span className="font-semibold text-black">1.</span>
            <p>Abra o aplicativo do seu banco</p>
          </div>
          <div className="flex gap-3">
            <span className="font-semibold text-black">2.</span>
            <p>Escolha a opção PIX e escaneie o QR Code ou cole o código</p>
          </div>
          <div className="flex gap-3">
            <span className="font-semibold text-black">3.</span>
            <p>Confirme as informações e finalize o pagamento</p>
          </div>
          <div className="flex gap-3">
            <span className="font-semibold text-black">4.</span>
            <p>Pronto! Você receberá a confirmação por email</p>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Importante</h3>
        <ul className="space-y-2 text-xs text-neutral-600">
          <li>• O código PIX é válido por 24 horas</li>
          <li>• Após o pagamento, a confirmação é automática</li>
          <li>• Em caso de dúvidas, entre em contato conosco</li>
        </ul>
      </div>

      <div className="text-center">
        <p className="text-xs text-neutral-500">
          Problemas com o pagamento?{" "}
          <a href="#" className="text-black hover:underline">
            Fale Conosco
          </a>
        </p>
      </div>
    </div>
  );
}

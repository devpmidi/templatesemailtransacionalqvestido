import { Clock, CreditCard } from "lucide-react";
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function PendingPaymentCard() {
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
          Estamos processando o pagamento do seu cartão de crédito.
        </p>
      </div>

      <div className="border-2 border-black p-8 mb-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
            Pedido #12345678
          </p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <CreditCard className="w-6 h-6 text-black" />
            <div className="text-left">
              <p className="tracking-wide mb-1">Cartão de Crédito</p>
              <p className="text-sm text-neutral-600">**** **** **** 1234</p>
            </div>
          </div>
          <div className="bg-neutral-50 p-6">
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">
              Status do Pagamento
            </p>
            <p className="tracking-wide mb-3">Em Análise</p>
            <p className="text-xs text-neutral-600">
              A operadora do cartão está processando o pagamento
            </p>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Detalhes do Pagamento</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Valor Total</span>
            <span>R$ 889,80</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Parcelas</span>
            <span>3x de R$ 296,60</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Método</span>
            <span>Visa **** 1234</span>
          </div>
          <div className="border-t border-neutral-200 pt-3 mt-3">
            <div className="flex justify-between">
              <span className="tracking-wide">Status</span>
              <span className="tracking-wide">Processando</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="tracking-wide mb-2">Tempo de Processamento</h3>
            <p className="text-xs text-neutral-600 mb-4">
              O processamento do pagamento pode levar de alguns minutos até 48 horas, dependendo da operadora do cartão.
            </p>
            <p className="text-xs text-neutral-600">
              Você receberá um email assim que o pagamento for aprovado e seu pedido entrará em separação.
            </p>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">O Que Acontece Agora?</h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-6 h-6 bg-black text-white flex items-center justify-center flex-shrink-0 text-xs">
              1
            </div>
            <div>
              <p className="tracking-wide mb-1">Análise do Pagamento</p>
              <p className="text-xs text-neutral-600">A operadora está verificando os dados</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 border border-neutral-300 text-neutral-400 flex items-center justify-center flex-shrink-0 text-xs">
              2
            </div>
            <div>
              <p className="tracking-wide text-neutral-600 mb-1">Aprovação</p>
              <p className="text-xs text-neutral-500">Você receberá um email de confirmação</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 border border-neutral-300 text-neutral-400 flex items-center justify-center flex-shrink-0 text-xs">
              3
            </div>
            <div>
              <p className="tracking-wide text-neutral-600 mb-1">Separação do Pedido</p>
              <p className="text-xs text-neutral-500">Iniciaremos a preparação do envio</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Importante</h3>
        <ul className="space-y-2 text-xs text-neutral-600">
          <li>• Não é necessário fazer nenhuma ação adicional</li>
          <li>• Mantenha seus dados de contato atualizados</li>
          <li>• Em caso de recusa, você será notificado por email</li>
        </ul>
      </div>

      <div className="text-center">
        <p className="text-xs text-neutral-500">
          Dúvidas sobre o pagamento?{" "}
          <a href="#" className="text-black hover:underline">
            Fale Conosco
          </a>
        </p>
      </div>
    </div>
  );
}

import { Lock, Shield, Clock } from 'lucide-react';
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function PasswordReset() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 border-2 border-black mb-4">
          <Lock className="w-6 h-6 text-black" />
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Redefinir Sua Senha</h1>
        <p className="text-neutral-600 text-sm tracking-wide">Recebemos uma solicitação para redefinir a senha da sua conta.</p>
      </div>

      <div className="border-2 border-black p-6 mb-8">
        <div className="flex items-start gap-3">
          <Clock className="w-4 h-4 text-black mt-1 flex-shrink-0" />
          <div>
            <p className="tracking-wide mb-1">Link válido por 1 hora</p>
            <p className="text-xs text-neutral-600">
              Por segurança, este link expira em 21 de Abril, 2026 às 16:35
            </p>
          </div>
        </div>
      </div>

      <div className="bg-neutral-900 text-white p-10 mb-8 text-center">
        <p className="text-xs text-neutral-300 mb-6">
          Clique no botão abaixo para criar uma nova senha
        </p>
        <button className="bg-white text-black px-10 py-4 text-xs uppercase tracking-widest hover:bg-neutral-100 transition-colors mb-6">
          Redefinir Minha Senha
        </button>
        <p className="text-xs text-neutral-400 mb-3">
          Ou copie e cole este link no seu navegador:
        </p>
        <div className="bg-black/30 p-4 border border-neutral-700">
          <p className="text-xs font-mono text-neutral-300 break-all">
            https://www.qvestido.com/reset-password?token=abc123def456ghi789jkl012mno345
          </p>
        </div>
      </div>

      <div className="border border-neutral-300 p-6 mb-8">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
          <div>
            <p className="tracking-wide mb-2">Você não solicitou esta alteração?</p>
            <p className="text-xs text-neutral-600 mb-3">
              Se você não solicitou a redefinição de senha, ignore este email. Sua senha permanecerá a mesma e sua conta está segura.
            </p>
            <p className="text-xs text-neutral-600 mb-2">
              Por precaução, recomendamos que você:
            </p>
            <ul className="space-y-1 text-xs text-neutral-600">
              <li>• Verifique atividades suspeitas na sua conta</li>
              <li>• Altere sua senha imediatamente</li>
              <li>• Entre em contato com nossa equipe de segurança</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <h3 className="mb-4 text-xs uppercase tracking-widest">Informações da Solicitação</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-600">Data e Hora</span>
            <span>21 de Abril, 2026 - 15:35</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Endereço IP</span>
            <span className="font-mono text-xs">192.168.1.100</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Dispositivo</span>
            <span>Chrome no Windows</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-600">Localização</span>
            <span>São Paulo, Brasil</span>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-8 mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Dicas de Segurança</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="flex gap-2">
            <span className="text-black">✓</span>
            <span className="text-neutral-600">Use senhas fortes e únicas</span>
          </div>
          <div className="flex gap-2">
            <span className="text-black">✓</span>
            <span className="text-neutral-600">Ative autenticação em duas etapas</span>
          </div>
          <div className="flex gap-2">
            <span className="text-black">✓</span>
            <span className="text-neutral-600">Não compartilhe sua senha</span>
          </div>
          <div className="flex gap-2">
            <span className="text-black">✓</span>
            <span className="text-neutral-600">Atualize regularmente suas credenciais</span>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-neutral-500">
        <p>
          Problemas ou dúvidas?{' '}
          <a href="#" className="text-black hover:underline">
            Contate nosso suporte
          </a>
        </p>
      </div>
    </div>
  );
}

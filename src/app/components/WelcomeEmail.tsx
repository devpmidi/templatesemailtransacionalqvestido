import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function WelcomeEmail() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
        <h1 className="mb-4 text-3xl tracking-wide">Bem-vindo(a)</h1>
        <p className="text-neutral-600 text-sm tracking-wide">
          É um prazer tê-lo(a) conosco.
        </p>
      </div>

      <div className="border border-black p-12 mb-12 text-center">
        <p className="text-xs uppercase tracking-widest text-neutral-600 mb-6">
          Exclusivo para você
        </p>
        <h2 className="mb-4 text-2xl tracking-wide">R$50,00 OFF </h2>
        <p className="text-sm text-neutral-600 mb-8 max-w-md mx-auto">
          Use o código abaixo em sua primeira compra acima de R$399,90*
        </p>
        <div className="inline-block border-2 border-dashed border-black px-8 py-6">
          <p className="text-3xl font-light tracking-[0.3em] mb-2">BEMVINDA</p>
          <p className="text-xs text-neutral-500 tracking-wider">*VÁLIDO PARA PRODUTOS DA COLEÇÃO VIGENTE</p>
        </div>
      </div>

      <div className="mb-12">
        <div className="grid grid-cols-3 gap-px bg-neutral-200">
          <div className="bg-white p-8 text-center">
            <p className="text-xs uppercase tracking-widest text-neutral-600 mb-2">Frete Fixo</p>
            <p className="text-xs text-neutral-500">Para todo Brasil</p>
          </div>
          <div className="bg-white p-8 text-center">
            <p className="text-xs uppercase tracking-widest text-neutral-600 mb-2">Trocas</p>
            <p className="text-xs text-neutral-500">Até 7 dias corridos após recebimento</p>
          </div>
          <div className="bg-white p-8 text-center">
            <p className="text-xs uppercase tracking-widest text-neutral-600 mb-2">Segurança</p>
            <p className="text-xs text-neutral-500">Compra protegida</p>
          </div>
        </div>
      </div>

      <div className="bg-neutral-900 text-white p-12 mb-12">
        <h3 className="text-center mb-8 text-xl tracking-wide">Nova Coleção</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="aspect-[3/4] bg-neutral-800 mb-4"></div>
            <p className="text-xs tracking-wider mb-1">Vestido Minimalista</p>
            <p className="text-xs text-neutral-400">R$ 389,90</p>
          </div>
          <div>
            <div className="aspect-[3/4] bg-neutral-800 mb-4"></div>
            <p className="text-xs tracking-wider mb-1">Blazer Estruturado</p>
            <p className="text-xs text-neutral-400">R$ 549,90</p>
          </div>
          <div>
            <div className="aspect-[3/4] bg-neutral-800 mb-4"></div>
            <p className="text-xs tracking-wider mb-1">Calça Alfaiataria</p>
            <p className="text-xs text-neutral-400">R$ 429,90</p>
          </div>
        </div>
        <div className="text-center mt-8">
          <button className="border border-white px-10 py-3 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            Explorar Coleção
          </button>
        </div>
      </div>

      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-widest text-neutral-600 mb-6">Siga-nos</p>
        <div className="flex justify-center gap-8">
          <a href="#" className="text-xs tracking-wider text-neutral-600 hover:text-black transition-colors">
            Instagram
          </a>
          <a href="#" className="text-xs tracking-wider text-neutral-600 hover:text-black transition-colors">
            Pinterest
          </a>
          <a href="#" className="text-xs tracking-wider text-neutral-600 hover:text-black transition-colors">
            Facebook
          </a>
        </div>
      </div>

      <div className="text-center py-8 border-t border-neutral-200">
        <p className="text-xs text-neutral-500 tracking-wide">
          QVESTIDO © 2026 — Estilo atemporal, elegância contemporânea
        </p>
      </div>
    </div>
  );
}

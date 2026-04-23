import { Star, Camera, MessageSquare } from 'lucide-react';
import logoQvestido from "../../imports/QVESTIDO_Prancheta_1.png";

export function ReviewRequest() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12 pt-8">
        <img src={logoQvestido} alt="QVESTIDO" className="h-20 mx-auto mb-8" />
        <div className="w-16 h-px bg-black mx-auto mb-8"></div>
      </div>

      <div className="text-center mb-8">
        <div className="flex justify-center gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-6 h-6 text-black" />
          ))}
        </div>
        <h1 className="mb-3 text-2xl tracking-wide">Como Foi Sua Experiência?</h1>
        <p className="text-neutral-600 text-sm tracking-wide">Adoraríamos saber o que você achou dos produtos que recebeu</p>
      </div>

      <div className="mb-8">
        <h3 className="mb-6 text-xs uppercase tracking-widest">Produtos do Pedido #12345678</h3>

        <div className="border border-neutral-200 p-6 mb-6">
          <div className="flex gap-4 mb-6">
            <div className="w-24 h-24 bg-neutral-100"></div>
            <div className="flex-1">
              <h4 className="tracking-wide mb-1">Vestido Minimalista</h4>
              <p className="text-xs text-neutral-500">Tamanho: M | Cor: Preto</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest mb-3">Como você avalia este produto?</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    className="w-10 h-10 border border-neutral-300 hover:border-black hover:bg-neutral-50 transition-colors flex items-center justify-center"
                  >
                    <Star className="w-5 h-5 text-neutral-400 hover:text-black" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest block mb-3">Conte-nos sua experiência</label>
              <textarea
                className="w-full border border-neutral-300 p-4 text-sm resize-none focus:border-black focus:outline-none"
                rows={3}
                placeholder="O que você achou do produto? Qualidade, caimento, acabamento..."
              ></textarea>
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest block mb-3 flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Adicione fotos (opcional)
              </label>
              <div className="border-2 border-dashed border-neutral-300 p-8 text-center hover:border-black transition-colors cursor-pointer">
                <Camera className="w-6 h-6 text-neutral-400 mx-auto mb-2" />
                <p className="text-xs text-neutral-600">Clique para adicionar fotos</p>
              </div>
            </div>

            <button className="w-full bg-black text-white py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
              Enviar Avaliação
            </button>
          </div>
        </div>

        <div className="border border-neutral-200 p-6">
          <div className="flex gap-4 mb-6">
            <div className="w-24 h-24 bg-neutral-100"></div>
            <div className="flex-1">
              <h4 className="tracking-wide mb-1">Blazer Estruturado</h4>
              <p className="text-xs text-neutral-500">Tamanho: P | Cor: Branco</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest mb-3">Como você avalia este produto?</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    className="w-10 h-10 border border-neutral-300 hover:border-black hover:bg-neutral-50 transition-colors flex items-center justify-center"
                  >
                    <Star className="w-5 h-5 text-neutral-400 hover:text-black" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest block mb-3">Conte-nos sua experiência</label>
              <textarea
                className="w-full border border-neutral-300 p-4 text-sm resize-none focus:border-black focus:outline-none"
                rows={3}
                placeholder="O que você achou do produto? Qualidade, caimento, acabamento..."
              ></textarea>
            </div>

            <button className="w-full bg-black text-white py-3 text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
              Enviar Avaliação
            </button>
          </div>
        </div>
      </div>

      <div className="border border-neutral-200 p-6 mb-8">
        <div className="flex items-start gap-3">
          <MessageSquare className="w-5 h-5 text-black mt-0.5" />
          <div>
            <h3 className="tracking-wide mb-2">Sua Opinião é Muito Importante</h3>
            <p className="text-xs text-neutral-600 mb-4">
              Suas avaliações ajudam outros clientes a fazerem melhores escolhas e nos ajudam a melhorar nossos produtos e serviços.
            </p>
            <ul className="text-xs text-neutral-600 space-y-2">
              <li>✓ Suas avaliações são verificadas e confiáveis</li>
              <li>✓ Você pode incluir fotos dos produtos</li>
              <li>✓ Contribua para nossa comunidade</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button className="text-neutral-600 hover:text-black text-xs tracking-wider">
          Avaliar Mais Tarde
        </button>
      </div>
    </div>
  );
}

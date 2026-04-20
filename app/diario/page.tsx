import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const prompts = [
  { prompt: "¿Cómo me siento hoy?", tipo: "mañana" },
  { prompt: "¿Qué le pido a Dios hoy?", tipo: "mañana" },
  { prompt: "¿Con qué intención arranco el día?", tipo: "mañana" },
  { prompt: "¿Qué fue lo más significativo del día?", tipo: "noche" },
  { prompt: "¿Cómo actué frente a un reto?", tipo: "noche" },
  { prompt: "¿De qué me siento orgullosa hoy?", tipo: "noche" },
];

const entradas = [
  { fecha: "Hoy", dia: "Sábado 19 Abril", tipo: "libre" },
];

export default function Diario() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">📓 Diario Personal</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;Escribir es la forma más honesta de conocerte a ti misma.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Entrada de hoy - mañana */}
        <div className="xl:col-span-2 space-y-5">
          <Card icon="🌸" title="Entrada de Mañana" color="pink">
            <p className="text-xs text-[#d4a0b5] italic mb-4">Escribe antes de revisar el teléfono. Sin filtros.</p>
            <div className="space-y-3">
              {prompts.filter(p => p.tipo === "mañana").map(({ prompt }) => (
                <div key={prompt}>
                  <p className="text-xs font-medium text-[#c2185b] mb-1">{prompt}</p>
                  <div className="bg-white rounded-xl p-3 min-h-[50px] border border-[#f8bbd9] text-xs text-[#d4a0b5] italic">—</div>
                </div>
              ))}
            </div>
          </Card>

          <Card icon="🌙" title="Entrada de Noche" color="soft">
            <p className="text-xs text-[#d4a0b5] italic mb-4">Antes de dormir — cierra el día con consciencia.</p>
            <div className="space-y-3">
              {prompts.filter(p => p.tipo === "noche").map(({ prompt }) => (
                <div key={prompt}>
                  <p className="text-xs font-medium text-[#c2185b] mb-1">{prompt}</p>
                  <div className="bg-white rounded-xl p-3 min-h-[50px] border border-[#f8bbd9] text-xs text-[#d4a0b5] italic">—</div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <p className="text-xs font-medium text-[#c2185b] mb-1">Espacio libre — lo que sea que necesitas soltar</p>
              <div className="bg-white rounded-xl p-3 min-h-[80px] border border-[#f8bbd9] text-xs text-[#d4a0b5] italic">—</div>
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          {/* Emoción del día */}
          <Card icon="💗" title="¿Cómo Estoy Hoy?" color="pink">
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { emoji: "✨", label: "Liviana" },
                { emoji: "🔥", label: "Motivada" },
                { emoji: "🙏", label: "En paz" },
                { emoji: "😔", label: "Bajoneada" },
                { emoji: "😤", label: "Frustrada" },
                { emoji: "💫", label: "Creciendo" },
              ].map(({ emoji, label }) => (
                <button key={label} className="bg-white rounded-xl p-2 border border-[#f8bbd9] hover:bg-[#fce4ec] hover:border-[#e75480] transition-all cursor-pointer">
                  <div className="text-lg">{emoji}</div>
                  <div className="text-[10px] text-[#b06080] mt-0.5">{label}</div>
                </button>
              ))}
            </div>
          </Card>

          {/* Frase del día */}
          <Card icon="💬" title="Frase que Me Llevo Hoy" color="white">
            <div className="bg-[#fff0f5] rounded-xl p-4 border border-[#fce4ec] text-center">
              <p className="text-xs text-[#880e4f] italic leading-relaxed">
                &ldquo;La vida no es solamente llegar — es en quién te conviertes mientras construyes.&rdquo;
              </p>
              <p className="text-[10px] text-[#d4a0b5] mt-2">— Isa Osorio</p>
            </div>
            <div className="mt-3">
              <p className="text-xs font-medium text-[#c2185b] mb-1">Mi frase de hoy</p>
              <div className="bg-[#fff0f5] rounded-xl p-3 min-h-[40px] border border-[#fce4ec] text-xs text-[#d4a0b5] italic">—</div>
            </div>
          </Card>

          {/* Historial */}
          <Card icon="📚" title="Últimas Entradas" color="soft">
            <div className="space-y-2 text-xs">
              {[1,2,3,4,5].map(n => (
                <div key={n} className="flex items-center gap-2 p-2 bg-white rounded-lg border border-[#f8bbd9] hover:border-[#e75480] cursor-pointer transition-colors">
                  <span className="text-[#f8bbd9]">📖</span>
                  <div className="flex-1">
                    <p className="text-[#880e4f] font-medium">Entrada {n}</p>
                    <p className="text-[#d4a0b5]">Fecha —</p>
                  </div>
                  <span className="text-[#d4a0b5]">→</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </PageLayout>
  );
}

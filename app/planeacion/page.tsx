import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const areas = ["Fe", "Cuerpo", "Camila", "Marca", "Hogar", "Pareja"];
const dias = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

export default function Planeacion() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">🗓️ Planeación Semanal</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;Una semana bien planeada es una semana que ya ganaste antes de empezar.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Intención de la semana */}
        <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card icon="🌅" title="Intención de la Semana" color="pink">
            <div className="space-y-2 text-xs">
              <p className="text-[#b06080] italic">¿Con qué energía/enfoque entras esta semana?</p>
              <div className="bg-white rounded-lg p-3 min-h-[60px] border border-[#f8bbd9] text-[#d4a0b5] italic">—</div>
            </div>
          </Card>

          <Card icon="🏆" title="3 Victorias que Quiero" color="white">
            <div className="space-y-2 text-xs">
              {[1,2,3].map(n => (
                <div key={n} className="flex items-start gap-2">
                  <span className="w-5 h-5 flex-shrink-0 rounded-full bg-[#fce4ec] text-[#c2185b] flex items-center justify-center font-bold text-[10px]">{n}</span>
                  <div className="bg-[#fff0f5] rounded-lg p-1.5 w-full min-h-[22px] border border-[#fce4ec] text-[#d4a0b5]">—</div>
                </div>
              ))}
            </div>
          </Card>

          <Card icon="⚠️" title="¿Qué Puede Complicarse?" color="soft">
            <div className="space-y-2 text-xs">
              <p className="text-[#b06080] italic">Obstáculos previstos y plan B</p>
              {[1,2].map(n => (
                <div key={n} className="bg-white rounded-lg p-2 min-h-[28px] border border-[#f8bbd9] text-[#d4a0b5]">—</div>
              ))}
            </div>
          </Card>
        </div>

        {/* Plan por día */}
        <div className="xl:col-span-2">
          <Card icon="📋" title="Plan Día a Día" color="white">
            <div className="space-y-3">
              {dias.map(dia => (
                <div key={dia} className="border-b border-[#fce4ec] last:border-0 pb-3 last:pb-0">
                  <p className="text-xs font-semibold text-[#e75480] mb-1.5">{dia}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-[10px] text-[#d4a0b5] mb-1">Prioridad 1</p>
                      <div className="bg-[#fff0f5] rounded p-1.5 min-h-[22px] border border-[#fce4ec] text-xs text-[#d4a0b5]">—</div>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#d4a0b5] mb-1">Prioridad 2</p>
                      <div className="bg-[#fff0f5] rounded p-1.5 min-h-[22px] border border-[#fce4ec] text-xs text-[#d4a0b5]">—</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          {/* Balance por área */}
          <Card icon="⚖️" title="Balance por Área" color="pink">
            <div className="space-y-2">
              {areas.map(area => (
                <div key={area}>
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="text-[#880e4f] font-medium">{area}</span>
                    <span className="text-[#d4a0b5]">0%</span>
                  </div>
                  <div className="h-1.5 bg-[#fce4ec] rounded-full">
                    <div className="h-1.5 bg-gradient-to-r from-[#f06292] to-[#c2185b] rounded-full w-0" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Revisión del fin de semana */}
          <Card icon="🔁" title="Revisión de Fin de Semana" color="soft">
            <div className="space-y-2 text-xs">
              {[
                "¿Cumplí mis 3 victorias?",
                "¿Qué área descuidé?",
                "¿Qué llevo a la siguiente semana?",
              ].map(p => (
                <div key={p}>
                  <p className="text-[#c2185b] font-medium mb-0.5">{p}</p>
                  <div className="bg-white rounded-lg p-2 min-h-[28px] border border-[#f8bbd9] text-[#d4a0b5]">—</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </PageLayout>
  );
}

import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const metas = [
  {
    icon: "🙏", clave: "FE", titulo: "Decidirme por Dios",
    descripcion: "Vivir desde la fe, no desde el miedo. Que cada decisión esté alineada con quién Dios quiere que yo sea.",
    hitos: [
      { hito: "Devocional constante 30 días seguidos", plazo: "Mayo 2026" },
      { hito: "Oración mañana y noche como hábito fijo", plazo: "Junio 2026" },
      { hito: "Servir en la iglesia", plazo: "2do semestre" },
    ],
    color: "pink" as const,
  },
  {
    icon: "🌿", clave: "CUERPO", titulo: "Transformar mi cuerpo",
    descripcion: "Energía, presencia y confianza. No solo cómo me veo — es cómo me siento al entrar a un cuarto.",
    hitos: [
      { hito: "30 días consecutivos entrenando", plazo: "Mayo 2026" },
      { hito: "Definir rutina de alimentación", plazo: "Mayo 2026" },
      { hito: "Sentirme cómoda en mi cuerpo", plazo: "Agosto 2026" },
      { hito: "Transformación visible en fotos", plazo: "Dic 2026" },
    ],
    color: "soft" as const,
  },
  {
    icon: "💰", clave: "DINERO", titulo: "Facturar $2,000 USD/mes",
    descripcion: "Libertad financiera real. Dejar la mentalidad de escasez y entrar a la de abundancia con orden.",
    hitos: [
      { hito: "Primer mes $500 USD", plazo: "Mayo 2026" },
      { hito: "Primer mes $1,000 USD", plazo: "Julio 2026" },
      { hito: "Primer mes $1,500 USD", plazo: "Sep 2026" },
      { hito: "$2,000 USD/mes sostenido", plazo: "Dic 2026" },
    ],
    color: "white" as const,
  },
];

const roadmap = [
  { periodo: "ABR–MAY 2026", titulo: "CIMIENTOS", items: ["Rutina diaria establecida","Hábitos espirituales fijos","Sistema JARVIS activo","Definir identidad de marca"] },
  { periodo: "JUN–JUL 2026", titulo: "MOMENTUM", items: ["Constancia en redes 3x/semana","Superar $1,000 USD/mes","Transformación física visible","Primer cliente nuevo por marca"] },
  { periodo: "AGO–SEP 2026", titulo: "ACELERACIÓN", items: ["Marca con comunidad activa","$1,500 USD/mes","Cuerpo en su mejor punto","Fe como estilo de vida"] },
  { periodo: "OCT–DIC 2026", titulo: "CONSOLIDACIÓN", items: ["$2,000 USD/mes sostenido","Marca con monetización propia","Cierre siendo irreconocible vs. Abril 2026"] },
];

export default function Metas() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">🎯 Metas y Roadmap 2026</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;Una meta no es un tope — es un piso. Es lo mínimo que acepto para mí.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {metas.map(({ icon, clave, titulo, descripcion, hitos, color }) => (
          <Card key={clave} icon={icon} title={`${clave} — ${titulo}`} color={color}>
            <p className="text-xs text-[#b06080] mb-3 italic">{descripcion}</p>
            <div className="space-y-1.5">
              {hitos.map(({ hito, plazo }) => (
                <div key={hito} className="flex items-start gap-2 text-xs">
                  <span className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 border border-[#f8bbd9] rounded bg-white" />
                  <div>
                    <span className="text-[#880e4f]">{hito}</span>
                    <span className="text-[#d4a0b5] ml-1">· {plazo}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Roadmap */}
      <Card icon="🗺" title="Roadmap Semestral 2026" color="pink">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {roadmap.map(({ periodo, titulo, items }) => (
            <div key={periodo} className="bg-white rounded-xl p-3 border border-[#f8bbd9]">
              <p className="text-xs font-bold text-[#e75480] mb-0.5">{periodo}</p>
              <p className="text-xs font-semibold text-[#c2185b] mb-2">{titulo}</p>
              <ul className="space-y-1">
                {items.map(i => (
                  <li key={i} className="text-xs text-[#b06080] flex items-start gap-1">
                    <span className="text-[#f8bbd9] mt-0.5">→</span>{i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </PageLayout>
  );
}

import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const tracker = ["L","M","X","J","V","S","D"];
const practicas = [
  { nombre: "Oración mañana", meta: "Diario · 5AM", icon: "🙏" },
  { nombre: "Oración noche", meta: "Diario · 8PM", icon: "🙏" },
  { nombre: "Devocional", meta: "5x/semana", icon: "📖" },
  { nombre: "Adoración / cantarle a Dios", meta: "Diario · 5AM", icon: "🎵" },
  { nombre: "Iglesia", meta: "1x/semana · Domingo", icon: "⛪" },
];
const versiculos = [
  "\"Todo lo puedo en Cristo que me fortalece.\" — Filipenses 4:13",
  "\"Porque yo sé los planes que tengo para ti...\" — Jeremías 29:11",
];

export default function Espiritualidad() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b] flex items-center gap-2">
          🙏 Espiritualidad
        </h1>
        <p className="text-[#e75480] mt-1 italic">
          &ldquo;Decidirte por Dios no es un evento. Es un estilo de vida.&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {/* Compromiso */}
        <Card icon="✨" title="Mi Compromiso Espiritual" color="pink">
          <div className="bg-white rounded-xl p-3 border border-[#f8bbd9] text-xs text-[#880e4f] leading-5 italic">
            Yo, Lina, me comprometo a vivir desde la fe y no desde el miedo.<br />
            A buscar primero el reino de Dios y su justicia.<br />
            A ser la mujer que Él diseñó — no la que el miedo limitó.
          </div>
        </Card>

        {/* Tracker semanal */}
        <Card icon="📅" title="Tracker Espiritual — Esta Semana" color="white">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-left text-[#d4a0b5] pb-2 font-medium">Práctica</th>
                  {tracker.map(d => (
                    <th key={d} className="text-[#e75480] pb-2 font-semibold px-1">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {practicas.map(({ nombre, icon }) => (
                  <tr key={nombre} className="border-t border-[#fce4ec]">
                    <td className="py-1.5 text-[#880e4f] pr-2">{icon} {nombre}</td>
                    {tracker.map(d => (
                      <td key={d} className="py-1.5 px-1 text-center">
                        <span className="w-4 h-4 border border-[#f8bbd9] rounded inline-block bg-[#fff0f5]" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Devocional */}
        <Card icon="📖" title="Devocional — Esta Semana" color="soft">
          <div className="space-y-3 text-xs">
            {[
              "Texto que estoy leyendo:",
              "Lo que Dios me habló:",
              "Cómo lo aplico hoy:",
            ].map((label) => (
              <div key={label}>
                <p className="font-semibold text-[#c2185b] mb-1">{label}</p>
                <div className="bg-white rounded-lg p-2 min-h-[40px] border border-[#f8bbd9] text-[#d4a0b5]">
                  Escribe aquí...
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Versículos */}
        <Card icon="✦" title="Versículos de Esta Temporada" color="pink">
          <ul className="space-y-2">
            {versiculos.map(v => (
              <li key={v} className="text-xs text-[#880e4f] bg-white rounded-lg p-2 border border-[#f8bbd9] italic">
                {v}
              </li>
            ))}
            <li className="text-xs text-[#d4a0b5] bg-[#fff0f5] rounded-lg p-2 border border-dashed border-[#f8bbd9]">
              + Agrega tu versículo...
            </li>
          </ul>
        </Card>

        {/* Oración escrita */}
        <Card icon="💬" title="Diálogo con Dios" color="white">
          <div className="space-y-2 text-xs">
            {[
              "Señor, hoy te quiero decir...",
              "Te pido por...",
              "Te agradezco por...",
              "Siento que me estás hablando de...",
            ].map((placeholder) => (
              <div key={placeholder}>
                <p className="text-[#e75480] font-medium mb-0.5">{placeholder}</p>
                <div className="bg-[#fff0f5] rounded-lg p-2 min-h-[32px] border border-[#fce4ec] text-[#d4a0b5]">
                  —
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Carta */}
        <Card icon="🌸" title="Carta a la Lina que Dios Ve" color="soft">
          <div className="text-xs text-[#d4a0b5] italic mb-2">
            No como te ves en tu peor día — sino como Él te diseñó.
          </div>
          <div className="space-y-2 text-xs">
            {[
              "Soy una mujer que...",
              "Dios me creó para...",
              "Lo que Él ve en mí que yo aún no veo bien es...",
            ].map((placeholder) => (
              <div key={placeholder}>
                <p className="text-[#c2185b] font-medium mb-0.5">{placeholder}</p>
                <div className="bg-white rounded-lg p-2 min-h-[32px] border border-[#f8bbd9] text-[#d4a0b5]">—</div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </PageLayout>
  );
}

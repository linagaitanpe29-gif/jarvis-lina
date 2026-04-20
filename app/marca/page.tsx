import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const pilares = [
  { pilar: "Autenticidad", descripcion: "Mostrar quién eres de verdad, no una versión perfecta" },
  { pilar: "Fe y Espiritualidad", descripcion: "Dios es el eje de todo lo que compartes" },
  { pilar: "Disciplina y Mentalidad", descripcion: "Enseñar con el ejemplo, no solo con palabras" },
  { pilar: "Crecimiento personal", descripcion: "Documentar el proceso, no solo los resultados" },
];

const formatos = ["Reels", "Carrusel", "Historia", "Live / Video largo"];

const dias = ["L","M","X","J","V","S","D"];

export default function Marca() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">📱 Marca Personal</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;Tu marca no es lo que dices de ti. Es lo que la gente siente cuando te ve.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {/* Pilares de marca */}
        <Card icon="🌟" title="Pilares de Mi Marca" color="pink">
          <div className="space-y-3">
            {pilares.map(({ pilar, descripcion }) => (
              <div key={pilar} className="border-l-2 border-[#e75480] pl-3">
                <p className="text-xs font-semibold text-[#c2185b]">{pilar}</p>
                <p className="text-xs text-[#b06080] mt-0.5">{descripcion}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Calendario de contenido */}
        <Card icon="📆" title="Contenido Esta Semana" color="white">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-left text-[#d4a0b5] pb-3 font-medium">Día</th>
                  {formatos.map(f => (
                    <th key={f} className="text-[#d4a0b5] pb-3 font-medium text-center px-1">{f.split(" ")[0]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dias.map(d => (
                  <tr key={d} className="border-t border-[#fce4ec]">
                    <td className="py-2 text-[#880e4f] font-medium">{d}</td>
                    {formatos.map(f => (
                      <td key={f} className="py-2 px-1 text-center">
                        <span className="w-4 h-4 border border-[#f8bbd9] rounded inline-block bg-[#fff0f5] hover:bg-[#fce4ec] cursor-pointer transition-colors" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Ideas de contenido */}
        <Card icon="💡" title="Ideas de Contenido" color="soft">
          <div className="space-y-2 text-xs">
            <p className="text-[#d4a0b5] italic mb-2">Dump de ideas — sin filtrar</p>
            {[1,2,3,4,5].map(n => (
              <div key={n} className="flex items-start gap-2">
                <span className="text-[#f8bbd9] flex-shrink-0">→</span>
                <div className="bg-white rounded-lg p-1.5 w-full min-h-[22px] border border-[#f8bbd9] text-[#d4a0b5]">—</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Métricas */}
        <Card icon="📈" title="Métricas del Mes" color="pink">
          <div className="space-y-2 text-xs">
            {[
              { label: "Seguidores actuales", valor: "—" },
              { label: "Nuevos seguidores", valor: "—" },
              { label: "Publicaciones hechas", valor: "0" },
              { label: "Post con más alcance", valor: "—" },
              { label: "Leads / DMs recibidos", valor: "0" },
            ].map(({ label, valor }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-[#b06080]">{label}</span>
                <span className="font-semibold text-[#c2185b]">{valor}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Estrategia */}
        <Card icon="🎯" title="Estrategia del Mes" color="white">
          <div className="space-y-2 text-xs">
            <div>
              <p className="text-[#c2185b] font-medium mb-1">Tema central del mes</p>
              <div className="bg-[#fff0f5] rounded-lg p-2 min-h-[30px] border border-[#fce4ec] text-[#d4a0b5] italic">—</div>
            </div>
            <div>
              <p className="text-[#c2185b] font-medium mb-1">Call to action principal</p>
              <div className="bg-[#fff0f5] rounded-lg p-2 min-h-[30px] border border-[#fce4ec] text-[#d4a0b5] italic">—</div>
            </div>
            <div>
              <p className="text-[#c2185b] font-medium mb-1">Colaboración o collab posible</p>
              <div className="bg-[#fff0f5] rounded-lg p-2 min-h-[30px] border border-[#fce4ec] text-[#d4a0b5] italic">—</div>
            </div>
          </div>
        </Card>

        {/* Reflexión */}
        <Card icon="💬" title="Reflexión de Marca" color="soft">
          <div className="space-y-2 text-xs">
            {[
              "¿Estoy siendo auténtica en lo que publico?",
              "¿Qué contenido conectó más esta semana?",
              "¿Qué evité publicar por miedo?",
            ].map(p => (
              <div key={p}>
                <p className="text-[#c2185b] font-medium mb-0.5">{p}</p>
                <div className="bg-white rounded-lg p-2 min-h-[28px] border border-[#f8bbd9] text-[#d4a0b5]">—</div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </PageLayout>
  );
}

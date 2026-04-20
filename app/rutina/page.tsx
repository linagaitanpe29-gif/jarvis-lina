import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const bloques = [
  {
    titulo: "🌸 Bloque Personal",
    horario: "5:00 – 8:00 AM",
    color: "pink" as const,
    items: [
      { hora: "5:00 – 6:00", actividad: "🙏 Oración + adoración + cantarle a Dios" },
      { hora: "6:00 – 7:30", actividad: "🏋️ Entrenar" },
      { hora: "7:30 – 8:00", actividad: "✨ Alistarse / transición" },
    ],
  },
  {
    titulo: "💼 Bloque Trabajo Camila",
    horario: "8:00 AM – 12:00 PM",
    color: "white" as const,
    items: [
      { hora: "8:00 – 9:00",   actividad: "🍳 Desayuno + organización del día" },
      { hora: "9:00 – 12:00",  actividad: "💻 Trabajo cliente — full enfoque (3h)" },
    ],
  },
  {
    titulo: "🌿 Bloque Descanso + Marca",
    horario: "12:00 – 5:00 PM",
    color: "soft" as const,
    items: [
      { hora: "12:00 – 2:00", actividad: "🍽️ Almuerzo + descanso" },
      { hora: "2:00 – 5:00",  actividad: "📱 Marca Personal — redes, contenido, estrategia" },
    ],
  },
  {
    titulo: "📚 Bloque Crecimiento + Hogar",
    horario: "5:00 – 8:00 PM",
    color: "pink" as const,
    items: [
      { hora: "5:00 – 6:00", actividad: "📖 Estudiar / educarse" },
      { hora: "6:00 – 7:00", actividad: "🏠 Organizar casa" },
      { hora: "7:00 – 7:30", actividad: "🥗 Preparar almuerzos del día siguiente" },
      { hora: "7:30 – 8:00", actividad: "💛 Conexión con la pareja" },
    ],
  },
  {
    titulo: "🌙 Cierre Sagrado",
    horario: "8:00 – 10:00 PM",
    color: "soft" as const,
    items: [
      { hora: "8:00 – 8:30", actividad: "🙏 Oración + lectura + skincare" },
      { hora: "8:30 – 9:30", actividad: "📺 Descanso libre — televisión" },
      { hora: "10:00",        actividad: "😴 DORMIR" },
    ],
  },
];

export default function Rutina() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b] flex items-center gap-2">
          🌅 Rutina Diaria
        </h1>
        <p className="text-[#e75480] mt-1 italic">
          &ldquo;La disciplina se entrena cuando no hay motivación.&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {bloques.map(({ titulo, horario, color, items }) => (
          <Card key={titulo} icon="" title={`${titulo} · ${horario}`} color={color}>
            <div className="space-y-1.5">
              {items.map(({ hora, actividad }) => (
                <div key={hora} className="flex items-start gap-2 text-xs">
                  <span className="text-[#d4a0b5] w-20 flex-shrink-0 pt-0.5">{hora}</span>
                  <div className="flex items-start gap-1.5">
                    <span className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 border border-[#f8bbd9] rounded bg-white" />
                    <span className="text-[#880e4f]">{actividad}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}

        {/* Ajuste del día */}
        <Card icon="📝" title="Ajuste de Hoy" color="white">
          <p className="text-xs text-[#d4a0b5] mb-2">¿Hay algo que cambia la rutina hoy?<br/>Cita médica, iglesia especial, reunión...</p>
          <div className="bg-[#fff0f5] rounded-lg p-3 min-h-[80px] border border-[#fce4ec] text-xs text-[#d4a0b5] italic">
            Sin ajustes hoy ✦
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}

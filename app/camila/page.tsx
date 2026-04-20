import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const tareas = [
  { tarea: "Revisar correos y mensajes", prioridad: "alta" },
  { tarea: "Actualizar reporte semanal", prioridad: "alta" },
  { tarea: "Reunión / llamada programada", prioridad: "media" },
  { tarea: "Editar o publicar contenido", prioridad: "media" },
  { tarea: "Organizar carpetas y archivos", prioridad: "baja" },
];

const semana = ["L","M","X","J","V"];

export default function Camila() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">💻 Proyecto Camila</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;3 horas de enfoque total valen más que 8 horas dispersas.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {/* Estado del proyecto */}
        <Card icon="📊" title="Estado del Proyecto" color="pink">
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-[#b06080]">Horas esta semana</span>
              <span className="font-bold text-[#c2185b]">0 / 15h</span>
            </div>
            <div className="h-2 bg-[#fce4ec] rounded-full">
              <div className="h-2 bg-gradient-to-r from-[#f06292] to-[#c2185b] rounded-full w-0" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#b06080]">Ingreso este mes</span>
              <span className="font-bold text-[#c2185b]">$—</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#b06080]">% de meta $2,000</span>
              <span className="font-bold text-[#c2185b]">0%</span>
            </div>
          </div>
        </Card>

        {/* Tracker semanal */}
        <Card icon="📅" title="Tracker de Horas — Esta Semana" color="white">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-left text-[#d4a0b5] pb-3 font-medium pr-4">Día</th>
                  <th className="text-[#d4a0b5] pb-3 font-medium">Horas</th>
                  <th className="text-[#d4a0b5] pb-3 font-medium">Enfoque</th>
                  <th className="text-[#d4a0b5] pb-3 font-medium text-right">Completado</th>
                </tr>
              </thead>
              <tbody>
                {semana.map(d => (
                  <tr key={d} className="border-t border-[#fce4ec]">
                    <td className="py-2 text-[#880e4f] pr-4 font-medium">{d}</td>
                    <td className="py-2 text-center text-[#d4a0b5]">3h</td>
                    <td className="py-2 text-center text-[#d4a0b5]">—</td>
                    <td className="py-2 text-right">
                      <span className="w-4 h-4 border border-[#f8bbd9] rounded inline-block bg-[#fff0f5] hover:bg-[#fce4ec] cursor-pointer transition-colors" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Tareas prioritarias */}
        <Card icon="✅" title="Tareas de Esta Semana" color="soft">
          <div className="space-y-2">
            {tareas.map(({ tarea, prioridad }) => (
              <div key={tarea} className="flex items-start gap-2 text-xs">
                <span className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 border border-[#f8bbd9] rounded bg-white" />
                <div className="flex-1">
                  <span className="text-[#880e4f]">{tarea}</span>
                  <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full ${
                    prioridad === "alta" ? "bg-[#fce4ec] text-[#c2185b]" :
                    prioridad === "media" ? "bg-[#fff0f5] text-[#e75480]" :
                    "bg-white text-[#d4a0b5]"
                  }`}>{prioridad}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Notas del proyecto */}
        <Card icon="📝" title="Notas y Contexto" color="white">
          <div className="space-y-2 text-xs">
            <div>
              <p className="text-[#c2185b] font-medium mb-1">¿En qué está el proyecto ahora?</p>
              <div className="bg-[#fff0f5] rounded-lg p-2 min-h-[50px] border border-[#fce4ec] text-[#d4a0b5] italic">—</div>
            </div>
            <div>
              <p className="text-[#c2185b] font-medium mb-1">Próximo entregable</p>
              <div className="bg-[#fff0f5] rounded-lg p-2 min-h-[30px] border border-[#fce4ec] text-[#d4a0b5] italic">—</div>
            </div>
          </div>
        </Card>

        {/* Bloqueos */}
        <Card icon="🚧" title="¿Hay algo que me bloquea?" color="pink">
          <div className="space-y-2 text-xs">
            {["Información pendiente de Camila","Tarea que no sé cómo hacer","Algo que pospuse sin razón"].map(b => (
              <div key={b} className="flex items-start gap-2">
                <span className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 border border-[#f8bbd9] rounded bg-white" />
                <span className="text-[#880e4f]">{b}</span>
              </div>
            ))}
            <div className="bg-white rounded-lg p-2 min-h-[30px] border border-[#f8bbd9] text-[#d4a0b5] italic mt-2">Otro bloqueo...</div>
          </div>
        </Card>

        {/* Reflexión */}
        <Card icon="💬" title="Reflexión del Proyecto" color="soft">
          <div className="space-y-2 text-xs">
            {["¿Estoy dando mi 100% en las 3 horas?","¿Hay algo que puedo mejorar en mi entrega?","¿Cómo está la relación con Camila?"].map(p => (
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

import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const dias = ["L","M","X","J","V","S","D"];
const habitos = [
  { icon: "🙏", nombre: "Oración mañana" },
  { icon: "🙏", nombre: "Oración noche" },
  { icon: "📖", nombre: "Devocional" },
  { icon: "🏋️", nombre: "Entrenamiento" },
  { icon: "📱", nombre: "Contenido publicado" },
  { icon: "💻", nombre: "3h trabajo Camila" },
  { icon: "📖", nombre: "Estudiar/educarse" },
  { icon: "🏠", nombre: "Casa organizada" },
  { icon: "💛", nombre: "Conexión pareja" },
  { icon: "😴", nombre: "Dormir antes 10pm" },
];

export default function Habitos() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">📊 Tracker de Hábitos</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;No atraes lo que deseas. Atraes lo que haces todos los días.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Tracker principal */}
        <div className="xl:col-span-2">
          <Card icon="🏆" title="Mis Hábitos Ancla — Esta Semana" color="white">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr>
                    <th className="text-left text-[#d4a0b5] pb-3 font-medium pr-4">Hábito</th>
                    {dias.map(d => (
                      <th key={d} className="text-[#e75480] pb-3 font-bold px-2 text-center">{d}</th>
                    ))}
                    <th className="text-[#d4a0b5] pb-3 font-medium pl-2">%</th>
                  </tr>
                </thead>
                <tbody>
                  {habitos.map(({ icon, nombre }) => (
                    <tr key={nombre} className="border-t border-[#fce4ec]">
                      <td className="py-2 text-[#880e4f] pr-4 whitespace-nowrap">
                        {icon} {nombre}
                      </td>
                      {dias.map(d => (
                        <td key={d} className="py-2 px-2 text-center">
                          <span className="w-4 h-4 border border-[#f8bbd9] rounded inline-block bg-[#fff0f5] hover:bg-[#fce4ec] cursor-pointer transition-colors" />
                        </td>
                      ))}
                      <td className="py-2 pl-2 text-[#d4a0b5]">0%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          {/* Rachas */}
          <Card icon="🔥" title="Racha Actual" color="pink">
            <div className="space-y-2">
              {[
                { nombre: "Oración diaria", dias: 0 },
                { nombre: "Entrenamiento", dias: 0 },
                { nombre: "Contenido", dias: 0 },
              ].map(({ nombre, dias }) => (
                <div key={nombre} className="flex justify-between items-center">
                  <span className="text-xs text-[#880e4f]">{nombre}</span>
                  <span className="text-sm font-bold text-[#c2185b]">{dias} días</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Reflexión */}
          <Card icon="💬" title="Reflexión Semanal" color="soft">
            <div className="space-y-2 text-xs">
              {[
                "¿Qué hábito sostuve mejor?",
                "¿Cuál evadí y por qué?",
                "¿Qué ajusto la próxima semana?",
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

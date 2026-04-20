import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const gastos = ["Arriendo/servicios","Mercado","Transporte","Salud/bienestar","Educación","Otros"];
const creencias = [
  "Yo soy una mujer que cuida su dinero.",
  "Yo soy una mujer que factura mínimo $2,000 al mes.",
  "Sostenerme da paz.",
];

export default function Finanzas() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">💰 Finanzas — Meta $2,000 USD/mes</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;El dinero que ganas hoy es el reflejo de lo mínimo que te has permitido.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {/* Meta del mes */}
        <Card icon="🎯" title="Meta del Mes" color="pink">
          <div className="text-center mb-4">
            <p className="text-3xl font-bold text-[#c2185b]">$0</p>
            <p className="text-xs text-[#d4a0b5]">de $2,000 USD</p>
          </div>
          <div className="h-3 bg-[#fce4ec] rounded-full overflow-hidden mb-3">
            <div className="h-3 bg-gradient-to-r from-[#f06292] to-[#c2185b] rounded-full w-0 transition-all" />
          </div>
          <div className="flex justify-between text-xs text-[#d4a0b5]">
            <span>0%</span><span>Meta: $2,000</span>
          </div>
        </Card>

        {/* Ingresos */}
        <Card icon="💵" title="Ingresos del Mes" color="white">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-[#d4a0b5] border-b border-[#fce4ec]">
                <th className="text-left pb-2 font-medium">Fuente</th>
                <th className="text-right pb-2 font-medium">Monto</th>
              </tr>
            </thead>
            <tbody>
              {["Camila","Marca Lina","Otro"].map(f => (
                <tr key={f} className="border-b border-[#fce4ec] last:border-0">
                  <td className="py-1.5 text-[#880e4f]">{f}</td>
                  <td className="py-1.5 text-right text-[#d4a0b5]">$—</td>
                </tr>
              ))}
              <tr className="font-bold">
                <td className="pt-2 text-[#c2185b]">TOTAL</td>
                <td className="pt-2 text-right text-[#c2185b]">$0</td>
              </tr>
            </tbody>
          </table>
        </Card>

        {/* Gastos */}
        <Card icon="📉" title="Gastos del Mes" color="soft">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-[#d4a0b5] border-b border-[#fce4ec]">
                <th className="text-left pb-2 font-medium">Categoría</th>
                <th className="text-right pb-2 font-medium">Real</th>
              </tr>
            </thead>
            <tbody>
              {gastos.map(g => (
                <tr key={g} className="border-b border-[#fce4ec] last:border-0">
                  <td className="py-1.5 text-[#880e4f]">{g}</td>
                  <td className="py-1.5 text-right text-[#d4a0b5]">$—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Ahorro */}
        <Card icon="💎" title="Ahorro" color="pink">
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#b06080]">Meta de ahorro</span>
              <span className="font-semibold text-[#c2185b]">$—</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#b06080]">Real ahorrado</span>
              <span className="font-semibold text-[#c2185b]">$0</span>
            </div>
            <div className="h-2 bg-[#fce4ec] rounded-full mt-2">
              <div className="h-2 bg-gradient-to-r from-[#f06292] to-[#e75480] rounded-full w-0" />
            </div>
            <p className="text-[#d4a0b5] italic text-center mt-2">&ldquo;Sostenerme da paz.&rdquo;</p>
          </div>
        </Card>

        {/* Creencias */}
        <Card icon="🧠" title="Creencias que Trabajo Este Mes" color="white">
          <ul className="space-y-2">
            {creencias.map(c => (
              <li key={c} className="flex items-start gap-2 text-xs text-[#880e4f]">
                <span className="text-[#e75480] flex-shrink-0">✦</span>{c}
              </li>
            ))}
          </ul>
        </Card>

        {/* Reflexión */}
        <Card icon="💬" title="Reflexión Financiera" color="soft">
          <div className="space-y-2 text-xs">
            {["¿A dónde fue el dinero este mes?","¿Qué decisión financiera tomé bien?","¿Qué evito el próximo mes?"].map(p => (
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

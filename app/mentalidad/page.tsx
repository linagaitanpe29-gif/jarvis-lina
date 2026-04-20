import PageLayout from "../components/PageLayout";
import Card from "../components/Card";

const afirmaciones = [
  "Yo soy una mujer que factura mínimo $2,000 al mes.",
  "Yo soy una mujer que cuida su dinero.",
  "Yo soy una mujer que siempre está en su mejor versión.",
  "Yo soy una mujer que entrena.",
  "Yo soy una mujer disciplinada y constante.",
  "Yo soy una constructora de sueños, no solo soñadora.",
  "Mi palabra es un contrato y todo lo que digo lo cumplo.",
  "Todo siempre sale a mi favor.",
  "Mi vida es increíble.",
  "Sostenerme da paz.",
];

const principios = [
  { categoria: "Estándares", items: ["Un estándar vive en el comportamiento, no en el deseo","No atraes lo que deseas — atraes lo que toleras","Defínelo como identidad: Yo SOY, no yo quiero"] },
  { categoria: "Disciplina Emocional", items: ["Una emoción no es instrucción — es información","Separa cómo te sientes de lo que haces","Actúa igual sin importar el estado de ánimo"] },
  { categoria: "Constancia", items: ["Constancia > Intensidad siempre","Días malos: hacer el 10%, no el cero","El éxito es aburrido — acciones simples repetidas"] },
  { categoria: "La Palabra", items: ["Mi palabra es un contrato","Empezar pequeño: cumplir UNA cosa al día y escalar","Cada vez que me fallo, le enseño a mi mente que todo es negociable"] },
  { categoria: "Dinero", items: ["Los problemas financieros se resuelven con administración","Define un piso financiero, no un techo","Sostenerme da paz"] },
  { categoria: "Dios y Fe", items: ["Decidirte por Dios es el eje de todo","La fe no es debilidad — es sabiduría","Hay hilos invisibles que Dios mueve a tu favor"] },
];

const frases = [
  "La vida no es solamente llegar — es en quién te conviertes mientras construyes.",
  "No estás posponiendo una tarea. Estás posponiendo tu vida.",
  "Si no puedes con los retos de este nivel, Dios no te enviará los de más arriba.",
  "Deja de ser soñadora. Conviértete en constructora.",
  "Si no he ganado, es porque el partido no ha terminado.",
];

export default function Mentalidad() {
  return (
    <PageLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#c2185b]">🧠 Biblioteca de Mentalidad</h1>
        <p className="text-[#e75480] mt-1 italic">&ldquo;Entrena tu mente como entrenas tu cuerpo. Todos los días.&rdquo;</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {/* Afirmaciones */}
        <Card icon="⚡" title="Mis Afirmaciones de Identidad" color="pink">
          <p className="text-xs text-[#d4a0b5] italic mb-3">Léelas en voz alta cada mañana</p>
          <ul className="space-y-1.5">
            {afirmaciones.map(a => (
              <li key={a} className="flex items-start gap-2 text-xs text-[#880e4f]">
                <span className="text-[#e75480] flex-shrink-0 mt-0.5">✦</span>{a}
              </li>
            ))}
          </ul>
        </Card>

        {/* Principios */}
        <div className="md:col-span-1 xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {principios.map(({ categoria, items }) => (
            <Card key={categoria} icon="🔑" title={categoria} color="white">
              <ul className="space-y-1">
                {items.map(i => (
                  <li key={i} className="text-xs text-[#880e4f] flex items-start gap-1.5">
                    <span className="text-[#f8bbd9] flex-shrink-0 mt-0.5">→</span>{i}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Frases */}
        <Card icon="💬" title="Frases que Me Resuenan" color="soft">
          <ul className="space-y-2">
            {frases.map(f => (
              <li key={f} className="text-xs text-[#880e4f] bg-white rounded-lg p-2 border border-[#f8bbd9] italic">
                &ldquo;{f}&rdquo;
              </li>
            ))}
          </ul>
        </Card>

      </div>
    </PageLayout>
  );
}

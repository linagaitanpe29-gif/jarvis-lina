import PageLayout from "./components/PageLayout";
import Card from "./components/Card";
import Link from "next/link";

const sections = [
  { href: "/espiritualidad", icon: "🙏", label: "Espiritualidad" },
  { href: "/rutina",         icon: "🌅", label: "Rutina Diaria" },
  { href: "/metas",          icon: "🎯", label: "Metas 2026" },
  { href: "/camila",         icon: "💼", label: "Proyecto Camila" },
  { href: "/marca",          icon: "📱", label: "Marca Personal" },
  { href: "/finanzas",       icon: "💰", label: "Finanzas" },
  { href: "/habitos",        icon: "📊", label: "Hábitos" },
  { href: "/mentalidad",     icon: "🧠", label: "Mentalidad" },
  { href: "/planeacion",     icon: "🗓", label: "Planeación" },
  { href: "/diario",         icon: "📓", label: "Diario" },
];

const afirmaciones = [
  "Yo soy una mujer que factura mínimo $2,000 al mes.",
  "Mi palabra es un contrato y todo lo que digo lo cumplo.",
  "Todo siempre sale a mi favor.",
  "Mi vida es increíble.",
  "Soy una constructora de sueños.",
];

const checklist = [
  "¿Cumplí mi palabra hoy?",
  "¿Hice mi tarea más importante?",
  "¿Hubo un momento donde me topé mentalmente?",
  "¿Cuál fue mi pequeña victoria de hoy?",
  "¿Qué ajusto mañana?",
];

export default function Home() {
  return (
    <PageLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-3xl">🤖</span>
          <h1 className="text-3xl font-bold text-[#c2185b]">JARVIS</h1>
        </div>
        <p className="text-[#e75480] text-lg">
          &ldquo;Dejaste de ser una soñadora. Ahora eres una <strong>constructora</strong>.&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {/* Estado de hoy */}
        <Card icon="⚡" title="Estado de Hoy" color="pink">
          <div className="space-y-2">
            {[
              { label: "Fecha", placeholder: "Hoy es..." },
              { label: "Energía (1-5)", placeholder: "⬜⬜⬜⬜⬜" },
              { label: "Una palabra para hoy", placeholder: "—" },
              { label: "🔥 Tarea más importante", placeholder: "La que mueve la aguja..." },
            ].map(({ label, placeholder }) => (
              <div key={label}>
                <p className="text-xs font-semibold text-[#c2185b] mb-0.5">{label}</p>
                <div className="bg-white rounded-lg px-3 py-1.5 text-[#b06080] text-xs border border-[#f8bbd9]">
                  {placeholder}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 3 Metas Ancla */}
        <Card icon="🎯" title="Mis 3 Metas Ancla 2026" color="soft">
          <div className="space-y-3">
            {[
              { icon: "🙏", meta: "FE", desc: "Decidirme por Dios · vivir desde la fe" },
              { icon: "🌿", meta: "CUERPO", desc: "Transformar mi físico · energía · confianza" },
              { icon: "💰", meta: "DINERO", desc: "Facturar mínimo $2,000 USD / mes" },
            ].map(({ icon, meta, desc }) => (
              <div key={meta} className="flex items-start gap-2">
                <span className="text-lg">{icon}</span>
                <div>
                  <span className="font-bold text-[#c2185b] text-xs">{meta} — </span>
                  <span className="text-[#b06080] text-xs">{desc}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Afirmaciones */}
        <Card icon="🌸" title="Afirmaciones — Leer en voz alta" color="pink">
          <ul className="space-y-2">
            {afirmaciones.map((a) => (
              <li key={a} className="flex items-start gap-2 text-xs text-[#880e4f]">
                <span className="text-[#e75480] flex-shrink-0">✦</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Resumen del mes */}
        <Card icon="📊" title="Resumen del Mes" color="white">
          <div className="space-y-2">
            {[
              { label: "💰 Facturado", value: "$___ / $2,000 USD" },
              { label: "🙏 Racha devocional", value: "___ días" },
              { label: "🏋️ Racha entrenamiento", value: "___ días" },
              { label: "📱 Posts esta semana", value: "___" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-0.5 border-b border-[#fce4ec] last:border-0">
                <span className="text-xs text-[#b06080]">{label}</span>
                <span className="text-xs font-semibold text-[#c2185b]">{value}</span>
              </div>
            ))}
            <div className="mt-3">
              <div className="flex justify-between text-xs text-[#d4a0b5] mb-1">
                <span>Meta mensual $2,000</span>
                <span>0%</span>
              </div>
              <div className="h-2 bg-[#fce4ec] rounded-full overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-[#f06292] to-[#e75480] rounded-full w-0" />
              </div>
            </div>
          </div>
        </Card>

        {/* Checklist nocturno */}
        <Card icon="🌙" title="Checklist Nocturno" color="soft">
          <p className="text-xs text-[#d4a0b5] mb-3 italic">Respóndelas cada noche con JARVIS</p>
          <ul className="space-y-2">
            {checklist.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs">
                <span className="mt-0.5 w-3.5 h-3.5 flex-shrink-0 border border-[#f8bbd9] rounded bg-white" />
                <span className="text-[#880e4f]">{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Navegación */}
        <Card icon="🧭" title="Mis Secciones JARVIS" color="white">
          <div className="grid grid-cols-2 gap-1.5">
            {sections.map(({ href, icon, label }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-1.5 px-2 py-2 rounded-xl bg-[#fff0f5] hover:bg-[#fce4ec] transition-colors text-xs text-[#c2185b] font-medium border border-[#fce4ec]"
              >
                <span>{icon}</span>
                <span className="truncate">{label}</span>
              </Link>
            ))}
          </div>
        </Card>

      </div>

      <div className="mt-10 text-center text-xs text-[#d4a0b5]">
        ✦ JARVIS · Sistema personal de Lina · Proyecto 25 ✦
      </div>
    </PageLayout>
  );
}

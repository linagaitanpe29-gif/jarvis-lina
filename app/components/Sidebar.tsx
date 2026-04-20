"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/",              icon: "🏠", label: "Home" },
  { href: "/espiritualidad",icon: "🙏", label: "Espiritualidad" },
  { href: "/rutina",        icon: "🌅", label: "Rutina Diaria" },
  { href: "/metas",         icon: "🎯", label: "Metas 2026" },
  { href: "/camila",        icon: "💼", label: "Proyecto Camila" },
  { href: "/marca",         icon: "📱", label: "Marca Personal" },
  { href: "/finanzas",      icon: "💰", label: "Finanzas" },
  { href: "/habitos",       icon: "📊", label: "Hábitos" },
  { href: "/mentalidad",    icon: "🧠", label: "Mentalidad" },
  { href: "/planeacion",    icon: "🗓", label: "Planeación" },
  { href: "/diario",        icon: "📓", label: "Diario" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-white border-r border-[#fce4ec] flex flex-col shadow-sm z-10">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-[#fce4ec]">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          <div>
            <p className="font-bold text-[#c2185b] text-sm leading-tight">JARVIS</p>
            <p className="text-[#f06292] text-xs">Centro de Mando · Lina</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl mb-1 text-sm transition-all ${
                active
                  ? "bg-[#fce4ec] text-[#c2185b] font-semibold"
                  : "text-[#b06080] hover:bg-[#fff0f5] hover:text-[#e75480]"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[#fce4ec]">
        <p className="text-xs text-[#d4a0b5] text-center">✦ Proyecto Lina 25 ✦</p>
      </div>
    </aside>
  );
}

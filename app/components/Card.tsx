interface CardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  color?: "pink" | "white" | "soft";
}

export default function Card({ title, icon, children, color = "white" }: CardProps) {
  const bg = {
    pink:  "bg-[#fce4ec] border-[#f8bbd9]",
    white: "bg-white border-[#fce4ec]",
    soft:  "bg-[#fff0f5] border-[#f8bbd9]",
  }[color];

  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${bg}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">{icon}</span>
        <h3 className="font-semibold text-[#c2185b] text-sm">{title}</h3>
      </div>
      <div className="text-[#3d1a24] text-sm">{children}</div>
    </div>
  );
}

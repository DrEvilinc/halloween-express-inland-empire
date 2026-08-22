export default function FloatingIcons() {
  const icons: { emoji: string; className: string }[] = [
    { emoji: "🎃", className: "top-10 left-[6%] text-5xl sm:text-6xl animate-float" },
    { emoji: "👻", className: "top-24 right-[8%] text-5xl sm:text-6xl animate-floatSlow" },
    { emoji: "🦇", className: "bottom-16 left-[12%] text-4xl sm:text-5xl animate-float" },
    { emoji: "🕸️", className: "bottom-8 right-[14%] text-4xl sm:text-5xl animate-floatSlow" },
    { emoji: "🕷️", className: "top-1/2 left-[2%] text-3xl sm:text-4xl animate-float hidden md:block" },
    { emoji: "💀", className: "top-1/3 right-[3%] text-3xl sm:text-4xl animate-floatSlow hidden md:block" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {icons.map((i) => (
        <span key={i.emoji} className={`absolute opacity-70 drop-shadow-lg ${i.className}`}>
          {i.emoji}
        </span>
      ))}
    </div>
  );
}

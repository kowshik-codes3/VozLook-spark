export function AuroraBackground({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Aurora blobs */}
      <div className="absolute -top-40 -left-40 h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(123,47,247,0.55),transparent_60%)] blur-3xl animate-aurora" />
      <div className="absolute top-1/3 -right-40 h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,217,255,0.4),transparent_60%)] blur-3xl animate-aurora [animation-delay:-6s]" />
      <div className="absolute -bottom-32 left-1/3 h-[50vh] w-[50vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.18),transparent_60%)] blur-3xl animate-aurora [animation-delay:-12s]" />

      {/* Subtle grain / dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating particles */}
      <Particles />
    </div>
  );
}

function Particles() {
  const particles = Array.from({ length: 28 });
  return (
    <div className="absolute inset-0">
      {particles.map((_, i) => {
        const size = 2 + ((i * 13) % 5);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 9) * 0.7;
        const dur = 10 + (i % 8);
        const color =
          i % 3 === 0
            ? "rgba(123,47,247,0.9)"
            : i % 3 === 1
            ? "rgba(0,217,255,0.8)"
            : "rgba(255,215,0,0.7)";
        return (
          <span
            key={i}
            className={i % 2 ? "animate-float-slow" : "animate-float-slower"}
            style={{
              position: "absolute",
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              borderRadius: 9999,
              background: color,
              boxShadow: `0 0 ${size * 4}px ${color}`,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              opacity: 0.7,
            }}
          />
        );
      })}
    </div>
  );
}

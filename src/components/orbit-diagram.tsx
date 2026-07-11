const nodes = [
  { step: "Teach", angle: -90, tone: "accent" },
  { step: "Generate", angle: 30, tone: "accent-2" },
  { step: "Improve", angle: 150, tone: "accent-3" },
] as const;

const toneClasses: Record<(typeof nodes)[number]["tone"], string> = {
  accent: "border-accent/50 text-accent",
  "accent-2": "border-accent-2/50 text-accent-2",
  "accent-3": "border-accent-3/50 text-accent-3",
};

export function OrbitDiagram() {
  return (
    <div className="orbit-wrap relative mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px]">
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-border" />

      <div className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface text-center font-display text-xs font-semibold uppercase tracking-wide text-muted">
        Loop
      </div>

      <div className="orbit-track absolute h-0 w-0">
        <div className="orbit-radius">
          <div className="orbit-counter flex h-3 w-3 items-center justify-center">
            <span className="h-3 w-3 rounded-full bg-accent shadow-[0_0_18px_4px_rgba(255,91,61,0.55)]" />
          </div>
        </div>
      </div>

      {nodes.map((n) => {
        const rad = (n.angle * Math.PI) / 180;
        const radius = 150;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        return (
          <div
            key={n.step}
            className="absolute"
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            <span
              className={`flex items-center rounded-full border bg-background px-4 py-2 text-sm font-semibold ${toneClasses[n.tone]}`}
            >
              {n.step}
            </span>
          </div>
        );
      })}
    </div>
  );
}

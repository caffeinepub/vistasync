import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "All records stored securely in the cloud",
  "Accessible from any device, anywhere",
  "Doctors can upload directly to your profile",
  "Smart medicine reminders keep you on track",
  "Seamless hospital-to-hospital data transfer",
];

const SVG_LINES = [
  { x1: 50, y1: 50, x2: 50, y2: 5 },
  { x1: 50, y1: 50, x2: 90, y2: 27 },
  { x1: 50, y1: 50, x2: 74, y2: 82 },
  { x1: 50, y1: 50, x2: 16, y2: 74 },
  { x1: 50, y1: 50, x2: 10, y2: 18 },
];

function ConnectedNodes() {
  return (
    <div className="relative w-64 h-64 mx-auto">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-vs-blue shadow-lg flex items-center justify-center z-10">
          <span className="text-white font-bold text-xs text-center leading-tight">
            Vista
            <br />
            Sync
          </span>
        </div>
      </div>
      {[
        { label: "Records", angle: 0, color: "bg-blue-100 text-vs-blue" },
        { label: "Doctors", angle: 72, color: "bg-green-100 text-vs-green" },
        {
          label: "Hospitals",
          angle: 144,
          color: "bg-purple-100 text-purple-600",
        },
        {
          label: "Medicines",
          angle: 216,
          color: "bg-orange-100 text-orange-600",
        },
        { label: "AI", angle: 288, color: "bg-pink-100 text-pink-600" },
      ].map((node) => {
        const rad = (node.angle - 90) * (Math.PI / 180);
        const r = 96;
        const x = 50 + r * Math.cos(rad) * 0.52;
        const y = 50 + r * Math.sin(rad) * 0.52;
        return (
          <div
            key={node.label}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${node.color} rounded-xl px-3 py-1.5 text-xs font-semibold shadow-sm border border-white`}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {node.label}
          </div>
        );
      })}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        {SVG_LINES.map((line) => (
          <line
            key={`${line.x2}-${line.y2}`}
            x1={`${line.x1}%`}
            y1={`${line.y1}%`}
            x2={`${line.x2}%`}
            y2={`${line.y2}%`}
            stroke="oklch(var(--vs-blue) / 0.2)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        ))}
      </svg>
    </div>
  );
}

export function Solution() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="solution"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-block text-vs-green font-semibold text-sm uppercase tracking-widest mb-3">
              The Solution
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-vs-text-primary mb-5">
              One Platform.
              <br />
              <span className="text-vs-green">Complete Health Control.</span>
            </h2>
            <p className="text-vs-text-secondary text-base leading-relaxed mb-8">
              VistaSync helps users manage all their health records digitally,
              track treatments, and connect with hospitals seamlessly. Your
              complete health history—one tap away.
            </p>
            <ul className="space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-vs-green shrink-0 mt-0.5" />
                  <span className="text-vs-text-primary text-sm">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            } flex justify-center`}
          >
            <ConnectedNodes />
          </div>
        </div>
      </div>
    </section>
  );
}

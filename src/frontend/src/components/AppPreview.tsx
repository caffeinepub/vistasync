import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { Activity, Bell, Calendar, FileText } from "lucide-react";

const STATS = [
  { v: "98", label: "SpO2" },
  { v: "72", label: "BPM" },
  { v: "36.6°", label: "Temp" },
];

const BAR_HEIGHTS = [60, 80, 45, 90, 70];

function PhoneMockup({
  title,
  color,
  children,
  delay = 0,
  isVisible,
}: {
  title: string;
  color: string;
  children: React.ReactNode;
  delay?: number;
  isVisible: boolean;
}) {
  return (
    <div
      className={`transition-all duration-600 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="bg-white rounded-2xl shadow-card-hover border border-border overflow-hidden w-48">
        <div className={`${color} px-4 py-3`}>
          <p className="text-white text-xs font-bold">{title}</p>
        </div>
        <div className="p-3 space-y-2">{children}</div>
      </div>
      <p className="text-center text-xs text-vs-text-secondary mt-2 font-medium">
        {title}
      </p>
    </div>
  );
}

export function AppPreview() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 bg-vs-blue-light"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-block text-vs-blue font-semibold text-sm uppercase tracking-widest mb-3">
            App Preview
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-vs-text-primary">
            See VistaSync in Action
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 items-end">
          <PhoneMockup
            title="Dashboard"
            color="bg-vs-blue"
            delay={0}
            isVisible={isVisible}
          >
            <div className="flex gap-2">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="flex-1 bg-blue-50 rounded-lg p-1.5 text-center"
                >
                  <p className="text-vs-blue font-bold text-sm">{s.v}</p>
                  <p className="text-vs-text-secondary text-xs">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 rounded-lg p-2">
              <div className="flex items-center gap-1.5 mb-1">
                <Activity className="w-3 h-3 text-vs-blue" />
                <p className="text-xs font-semibold text-vs-text-primary">
                  Activity
                </p>
              </div>
              {BAR_HEIGHTS.map((h) => (
                <div
                  key={h}
                  className="inline-block w-5 bg-vs-blue/70 rounded-sm mr-0.5"
                  style={{ height: `${h * 0.4}px`, verticalAlign: "bottom" }}
                />
              ))}
            </div>
          </PhoneMockup>

          <div className="-mb-6">
            <PhoneMockup
              title="Medicine Reminders"
              color="bg-vs-green"
              delay={100}
              isVisible={isVisible}
            >
              {[
                { name: "Metformin", time: "8:00 AM", done: true },
                { name: "Atorvastatin", time: "2:00 PM", done: false },
                { name: "Aspirin", time: "10:00 PM", done: false },
              ].map((med) => (
                <div key={med.name} className="flex items-center gap-2">
                  <Bell
                    className={`w-3 h-3 ${med.done ? "text-vs-green" : "text-gray-300"}`}
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-vs-text-primary">
                      {med.name}
                    </p>
                    <p className="text-xs text-vs-text-secondary">{med.time}</p>
                  </div>
                  {med.done && (
                    <span className="text-xs text-vs-green font-semibold">
                      ✓
                    </span>
                  )}
                </div>
              ))}
            </PhoneMockup>
          </div>

          <PhoneMockup
            title="Reports"
            color="bg-purple-600"
            delay={200}
            isVisible={isVisible}
          >
            {[
              { name: "Blood CBC", date: "Mar 20" },
              { name: "Chest X-Ray", date: "Feb 14" },
              { name: "Lipid Panel", date: "Jan 30" },
            ].map((r) => (
              <div key={r.name} className="flex items-center gap-2">
                <FileText className="w-3 h-3 text-purple-500" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-vs-text-primary">
                    {r.name}
                  </p>
                  <p className="text-xs text-vs-text-secondary">{r.date}</p>
                </div>
              </div>
            ))}
          </PhoneMockup>

          <div className="-mb-6">
            <PhoneMockup
              title="Appointments"
              color="bg-orange-500"
              delay={300}
              isVisible={isVisible}
            >
              <div className="grid grid-cols-5 gap-0.5 mb-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
                  <div
                    key={d}
                    className="text-center text-xs text-vs-text-secondary"
                  >
                    {d[0]}
                  </div>
                ))}
                {[24, 25, 26, 27, 28].map((d) => (
                  <div
                    key={d}
                    className={`text-center text-xs rounded py-0.5 ${
                      d === 26
                        ? "bg-orange-500 text-white font-bold"
                        : "text-vs-text-primary"
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="bg-orange-50 rounded-lg p-1.5">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-orange-500" />
                  <div>
                    <p className="text-xs font-semibold text-vs-text-primary">
                      Dr. Priya Sharma
                    </p>
                    <p className="text-xs text-vs-text-secondary">
                      10:30 AM · AIIMS
                    </p>
                  </div>
                </div>
              </div>
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { AlertTriangle, FileX, Luggage, PillIcon, Wifi } from "lucide-react";

const problems = [
  {
    icon: FileX,
    title: "Paper-based medical records",
    desc: "Hospitals rely on physical files, making it impossible to share records quickly.",
  },
  {
    icon: AlertTriangle,
    title: "Reports get lost",
    desc: "Critical test results vanish between visits, delaying treatment decisions.",
  },
  {
    icon: Wifi,
    title: "No connection between hospitals",
    desc: "Each hospital operates in isolation—no shared patient history.",
  },
  {
    icon: Luggage,
    title: "Patients carry files everywhere",
    desc: "Patients must physically transport documents to every appointment.",
  },
  {
    icon: PillIcon,
    title: "Medicine tracking is confusing",
    desc: "No reminders, no schedules—patients miss doses and lose track of prescriptions.",
  },
];

export function Problem() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="problem"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 bg-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-block text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">
            The Problem
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Healthcare is still disconnected
          </h2>
          <p className="text-slate-400 mt-3 text-base max-w-xl mx-auto">
            Millions of patients in India struggle with fragmented, paper-heavy
            healthcare every single day.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((item, i) => (
            <div
              key={item.title}
              className={`bg-slate-800/60 border border-slate-700 rounded-xl p-5 flex gap-4 items-start transition-all duration-500 hover:border-orange-400/40 hover:bg-slate-800 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm mb-1">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
          <div className="hidden lg:flex bg-slate-800/30 border border-slate-700/50 rounded-xl p-5 items-center justify-center">
            <p className="text-slate-500 text-sm text-center font-medium">
              These problems affect
              <br />
              <span className="text-orange-400 font-bold text-2xl">1.4B</span>
              <br />
              Indians every year.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

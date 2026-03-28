import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import {
  Activity,
  ArrowRight,
  Bell,
  Calendar,
  FileText,
  Shield,
  Stethoscope,
} from "lucide-react";

const NETWORK_NODES = [
  { top: "20%", left: "10%" },
  { top: "32%", left: "25%" },
  { top: "44%", left: "40%" },
  { top: "56%", left: "55%" },
  { top: "68%", left: "70%" },
  { top: "80%", left: "85%" },
];

function HeroDashboardMockup() {
  return (
    <div className="relative w-full max-w-sm mx-auto animate-float">
      <div className="bg-white rounded-3xl shadow-2xl border border-border p-4 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-vs-text-secondary font-medium">
              Good morning,
            </p>
            <p className="text-sm font-bold text-vs-text-primary">
              Rahul Sharma
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-vs-blue flex items-center justify-center">
            <span className="text-white text-xs font-bold">RS</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-vs-blue to-vs-blue/80 rounded-xl p-3 mb-3 text-white">
          <p className="text-xs opacity-80 mb-1">Health ID</p>
          <p className="text-sm font-mono font-bold tracking-wider">
            VS-2024-00142
          </p>
          <div className="flex items-center gap-1 mt-2">
            <div className="w-2 h-2 rounded-sm bg-white/40" />
            <div className="w-2 h-2 rounded-sm bg-white/40" />
            <div className="w-2 h-2 rounded-sm bg-white/40" />
            <div className="w-2 h-2 rounded-sm bg-white/40" />
            <p className="text-xs opacity-70 ml-1">Tap to show QR</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="rounded-lg p-2 text-center bg-blue-50 text-vs-blue">
            <p className="text-lg font-bold">12</p>
            <p className="text-xs opacity-80">Reports</p>
          </div>
          <div className="rounded-lg p-2 text-center bg-green-50 text-vs-green">
            <p className="text-lg font-bold">4</p>
            <p className="text-xs opacity-80">Medicines</p>
          </div>
          <div className="rounded-lg p-2 text-center bg-orange-50 text-orange-500">
            <p className="text-lg font-bold">2</p>
            <p className="text-xs opacity-80">Appts</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-vs-text-secondary mb-2">
            Recent Activity
          </p>
          {[
            {
              icon: FileText,
              label: "Blood Report uploaded",
              time: "2h ago",
              color: "text-vs-blue",
            },
            {
              icon: Bell,
              label: "Metformin reminder",
              time: "8:00 AM",
              color: "text-vs-green",
            },
            {
              icon: Calendar,
              label: "Dr. Priya - Tomorrow",
              time: "10:30 AM",
              color: "text-orange-500",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 py-1.5 border-b border-border last:border-0"
            >
              <item.icon className={`w-3.5 h-3.5 ${item.color} shrink-0`} />
              <p className="text-xs text-vs-text-primary flex-1 truncate">
                {item.label}
              </p>
              <p className="text-xs text-vs-text-secondary">{item.time}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -left-8 top-1/4 bg-white rounded-xl shadow-card px-3 py-2 flex items-center gap-2">
        <Shield className="w-4 h-4 text-vs-green" />
        <span className="text-xs font-semibold text-vs-text-primary">
          Encrypted
        </span>
      </div>
      <div className="absolute -right-6 bottom-1/4 bg-white rounded-xl shadow-card px-3 py-2 flex items-center gap-2">
        <Stethoscope className="w-4 h-4 text-vs-blue" />
        <span className="text-xs font-semibold text-vs-text-primary">
          500+ Hospitals
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const { ref, isVisible } = useIntersectionObserver(0.1);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="min-h-screen pt-20 pb-16 flex items-center bg-gradient-to-br from-white via-vs-blue-light to-white relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-vs-blue/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-vs-green/5 blur-3xl" />
        {NETWORK_NODES.map((pos) => (
          <div
            key={`${pos.top}-${pos.left}`}
            className="absolute w-2 h-2 rounded-full bg-vs-blue/20"
            style={{ top: pos.top, left: pos.left }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="inline-flex items-center gap-2 bg-vs-blue/10 text-vs-blue text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Activity className="w-3.5 h-3.5" />
              India's Unified Health Platform
            </div>

            <h1 className="font-heading text-5xl md:text-6xl font-extrabold text-vs-text-primary leading-tight mb-4">
              Smart Health,{" "}
              <span className="text-vs-green">Connected Life.</span>
            </h1>

            <p className="text-lg text-vs-text-secondary leading-relaxed mb-8 max-w-lg">
              A unified digital health platform that connects your medical
              records, doctors, and treatments—accessible anytime, anywhere.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-vs-blue hover:bg-vs-blue/90 text-white rounded-[10px] font-semibold px-7 shadow-sm"
                onClick={() => scrollTo("#contact")}
                data-ocid="hero.primary_button"
              >
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-[10px] font-semibold px-7 border-vs-blue text-vs-blue hover:bg-vs-blue/5"
                onClick={() => scrollTo("#hospitals")}
                data-ocid="hero.secondary_button"
              >
                For Hospitals
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-5 mt-10 pt-8 border-t border-border">
              {[
                { label: "10,000+", sub: "Patients" },
                { label: "500+", sub: "Hospitals" },
                { label: "50+", sub: "Cities" },
              ].map((stat) => (
                <div key={stat.sub}>
                  <p className="text-xl font-bold text-vs-text-primary">
                    {stat.label}
                  </p>
                  <p className="text-sm text-vs-text-secondary">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            } flex justify-center md:justify-end`}
          >
            <HeroDashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

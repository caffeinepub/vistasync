import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import {
  ArrowRight,
  ClipboardList,
  Clock,
  LayoutDashboard,
  Upload,
} from "lucide-react";

const benefits = [
  {
    icon: LayoutDashboard,
    title: "Doctor Dashboard",
    desc: "A clean, intuitive interface built for busy medical professionals.",
  },
  {
    icon: Upload,
    title: "Easy Report Upload",
    desc: "Upload prescriptions and reports in seconds directly to patient profiles.",
  },
  {
    icon: ClipboardList,
    title: "Full Patient History",
    desc: "Access complete patient records from any previous hospital visit.",
  },
  {
    icon: Clock,
    title: "Saves Time & Improves Care",
    desc: "Spend less time on paperwork and more time delivering quality care.",
  },
];

export function ForHospitals() {
  const { ref, isVisible } = useIntersectionObserver();

  const scrollTo = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hospitals"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24"
      style={{ background: "oklch(0.22 0.12 264)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-block text-vs-green font-semibold text-sm uppercase tracking-widest mb-3">
            For Healthcare Providers
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Built for Healthcare Providers
          </h2>
          <p className="text-blue-200 mt-3 text-base max-w-xl mx-auto">
            VistaSync integrates seamlessly into your hospital workflow—zero
            disruption, maximum efficiency.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.title}
              className={`bg-white/10 border border-white/15 rounded-xl p-6 flex gap-4 transition-all duration-500 hover:bg-white/15 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-11 h-11 rounded-xl bg-vs-green/20 flex items-center justify-center shrink-0">
                <benefit.icon className="w-5 h-5 text-vs-green" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">
                  {benefit.title}
                </h3>
                <p className="text-blue-200 text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-vs-green hover:bg-vs-green/90 text-white rounded-[10px] font-semibold px-8 shadow-sm"
            onClick={scrollTo}
            data-ocid="hospitals.primary_button"
          >
            Partner With Us <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

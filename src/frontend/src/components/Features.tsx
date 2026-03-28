import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import {
  Bell,
  Brain,
  Building2,
  Calendar,
  FileText,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Digital Health Records",
    desc: "Store all your reports, prescriptions, and medical history securely in one place.",
    color: "bg-blue-100 text-vs-blue",
  },
  {
    icon: Bell,
    title: "Medicine Reminders",
    desc: "Smart notifications ensure you never miss a dose, with full prescription tracking.",
    color: "bg-green-100 text-vs-green",
  },
  {
    icon: Calendar,
    title: "Doctor Appointments",
    desc: "Book appointment slots instantly with doctors across 500+ hospitals in India.",
    color: "bg-blue-100 text-vs-blue",
  },
  {
    icon: Building2,
    title: "Hospital Integration",
    desc: "Doctors upload reports directly to your profile—no paperwork, no delays.",
    color: "bg-green-100 text-vs-green",
  },
  {
    icon: Brain,
    title: "AI Health Assistant",
    desc: "Our AI explains your reports in plain language, so you always understand your health.",
    color: "bg-blue-100 text-vs-blue",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    desc: "OTP-based login and end-to-end encryption protect your most sensitive health data.",
    color: "bg-green-100 text-vs-green",
  },
];

export function Features() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="features"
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
            Features
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-vs-text-primary">
            Everything You Need,{" "}
            <span className="text-vs-blue">All in One Place</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className={`w-11 h-11 rounded-xl ${feature.color} flex items-center justify-center mb-4`}
              >
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-vs-text-primary text-base mb-2">
                {feature.title}
              </h3>
              <p className="text-vs-text-secondary text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { QrCode, Smartphone, Upload, UserPlus } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Register & Get Health ID",
    desc: "Sign up in minutes. Receive your unique Health ID and QR code instantly.",
  },
  {
    icon: QrCode,
    step: "02",
    title: "Show QR at Hospital",
    desc: "Visit any partner hospital and present your QR code to the receptionist.",
  },
  {
    icon: Upload,
    step: "03",
    title: "Doctor Uploads Reports",
    desc: "Your doctor uploads prescriptions and reports directly to your VistaSync profile.",
  },
  {
    icon: Smartphone,
    step: "04",
    title: "Access Everything in App",
    desc: "View records, manage medicines, and book appointments—all in one app.",
  },
];

export function HowItWorks() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="how-it-works"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-block text-vs-blue font-semibold text-sm uppercase tracking-widest mb-3">
            How It Works
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-vs-text-primary">
            Your Health Journey,{" "}
            <span className="text-vs-blue">Simplified</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-vs-blue via-vs-blue/50 to-vs-green" />

          {steps.map((step, i) => (
            <div
              key={step.step}
              className={`flex flex-col items-center text-center transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="relative mb-5">
                <div className="w-14 h-14 rounded-2xl bg-vs-blue flex items-center justify-center shadow-card z-10 relative">
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 text-xs font-bold text-white bg-vs-green rounded-full w-5 h-5 flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-heading font-bold text-vs-text-primary text-sm mb-2">
                {step.title}
              </h3>
              <p className="text-vs-text-secondary text-xs leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

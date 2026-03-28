import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { Heart, Target, Users } from "lucide-react";

const stats = [
  { value: "10,000+", label: "Patients Served" },
  { value: "500+", label: "Partner Hospitals" },
  { value: "50+", label: "Cities Covered" },
  { value: "99.9%", label: "Uptime" },
];

export function About() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="about"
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
            <span className="inline-block text-vs-blue font-semibold text-sm uppercase tracking-widest mb-3">
              About Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-vs-text-primary mb-5">
              About VistaSync
            </h2>
            <p className="text-vs-text-secondary text-base leading-relaxed mb-6">
              VistaSync is a healthcare technology platform designed to simplify
              medical record management and improve access to healthcare across
              India. We believe every patient deserves frictionless, dignified
              access to their own health data.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Heart,
                  title: "Our Mission",
                  desc: "Make quality healthcare accessible to every Indian, regardless of location.",
                },
                {
                  icon: Target,
                  title: "Our Vision",
                  desc: "A future where your health history follows you—not the other way around.",
                },
                {
                  icon: Users,
                  title: "Our Team",
                  desc: "Built by doctors, engineers, and designers who care deeply about health equity.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-vs-blue/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-vs-blue" />
                  </div>
                  <div>
                    <p className="font-semibold text-vs-text-primary text-sm">
                      {item.title}
                    </p>
                    <p className="text-vs-text-secondary text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl p-6 text-center ${
                    i % 2 === 0
                      ? "bg-vs-blue text-white"
                      : "bg-vs-green/10 border border-vs-green/20"
                  }`}
                >
                  <p
                    className={`font-heading text-3xl font-extrabold mb-1 ${
                      i % 2 === 0 ? "text-white" : "text-vs-green"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p
                    className={`text-sm font-medium ${
                      i % 2 === 0 ? "text-blue-100" : "text-vs-text-secondary"
                    }`}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

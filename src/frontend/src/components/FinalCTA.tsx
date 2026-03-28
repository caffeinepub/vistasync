import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  const { ref, isVisible } = useIntersectionObserver();

  const scrollTo = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.516 0.221 263.8) 0%, oklch(0.45 0.18 264) 50%, oklch(0.697 0.196 151.6) 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative">
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Join the future of healthcare
          </h2>
          <p className="text-blue-100 text-lg mb-10">
            Start managing your health smarter today
          </p>
          <Button
            size="lg"
            className="bg-white text-vs-blue hover:bg-blue-50 rounded-[10px] font-bold px-10 shadow-lg text-base"
            onClick={scrollTo}
            data-ocid="cta.primary_button"
          >
            Get Started <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

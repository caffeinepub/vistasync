import { Button } from "@/components/ui/button";
import { Heart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "For Hospitals", href: "#hospitals" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-border"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-8 h-8 rounded-lg bg-vs-blue flex items-center justify-center shadow-sm">
            <Heart className="w-4 h-4 text-white" fill="currentColor" />
          </div>
          <span className="font-heading font-bold text-lg text-vs-text-primary tracking-tight">
            Vista<span className="text-vs-blue">Sync</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNav(link.href)}
              className="text-sm font-medium text-vs-text-secondary hover:text-vs-blue transition-colors cursor-pointer"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            className="bg-vs-blue hover:bg-vs-blue/90 text-white rounded-[10px] px-5 font-medium shadow-sm"
            onClick={() => handleNav("#contact")}
            data-ocid="nav.primary_button"
          >
            Request Demo
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-vs-text-secondary"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-3 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNav(link.href)}
              className="text-sm font-medium text-vs-text-secondary hover:text-vs-blue transition-colors text-left py-1"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
          <Button
            className="bg-vs-blue hover:bg-vs-blue/90 text-white rounded-[10px] mt-2 font-medium"
            onClick={() => handleNav("#contact")}
            data-ocid="nav.primary_button"
          >
            Request Demo
          </Button>
        </div>
      )}
    </header>
  );
}

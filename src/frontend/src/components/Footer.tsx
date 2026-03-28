import { Heart } from "lucide-react";

const year = new Date().getFullYear();

const links = {
  Product: ["Features", "How It Works", "App Preview", "Pricing"],
  Company: ["About Us", "Blog", "Careers", "Press"],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "HIPAA Compliance",
    "Data Security",
  ],
};

export function Footer() {
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-vs-blue flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="font-heading font-bold text-lg text-white">
                Vista<span className="text-vs-blue">Sync</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              Smart Health, Connected Life.
              <br />
              India's unified digital health platform.
            </p>
            <div className="text-sm space-y-1">
              <p className="text-slate-500">support@vistasync.in</p>
              <p className="text-slate-500">+91 9481172775</p>
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-semibold text-white text-sm mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      className="text-sm text-slate-500 hover:text-slate-300 transition-colors text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            © {year}. Built with{" "}
            <Heart className="inline w-3.5 h-3.5 text-red-400 fill-current" />{" "}
            using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-sm text-slate-600">
            © {year} VistaSync. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

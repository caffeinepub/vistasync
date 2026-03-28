import { About } from "@/components/About";
import { AppPreview } from "@/components/AppPreview";
import { Contact } from "@/components/Contact";
import { Features } from "@/components/Features";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ForHospitals } from "@/components/ForHospitals";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Toaster />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <HowItWorks />
        <ForHospitals />
        <AppPreview />
        <About />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

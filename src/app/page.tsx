import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandGrid from "./components/BrandGrid";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import ComplianceBar from "./components/ComplianceBar";
import MobilePopup from "./components/MobilePopup";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const gclid = typeof params.gclid === 'string' ? params.gclid : undefined;

  return (
    <main className="min-h-screen felt-texture selection:bg-blue-500/30">
      <ComplianceBar />
      <Header />
      
      <Hero />
      
      <div id="brands" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16">
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-8" />
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-[0.2em] silver-text text-center">
            UK&apos;S TOP RATED <span className="gold-text">CASINO BRANDS</span>
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-4">Updated Daily | Expert Verified</p>
        </div>
        
        <BrandGrid gclidValue={gclid} />
      </div>

      <AboutSection />
      
      <Footer />

      {/* Mobile Popup Modal */}
      <MobilePopup gclidValue={gclid} />
    </main>
  );
}

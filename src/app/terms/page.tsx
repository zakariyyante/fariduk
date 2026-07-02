import Header from "../components/Header";
import Footer from "../components/Footer";
import ComplianceBar from "../components/ComplianceBar";

export default function TermsOfService() {
  return (
    <main className="min-h-screen felt-texture">
      <ComplianceBar />
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-black mb-12 silver-text">Terms of Service</h1>
        
        <div className="prose prose-invert max-w-none text-slate-400 space-y-10">
          <p className="text-lg font-medium">
            Last updated: July 2, 2026
          </p>
          
          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              1. Agreement to Terms
            </h2>
            <p className="leading-relaxed">
              By accessing our Website at fariduk.com, you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              2. Use License
            </h2>
            <p className="leading-relaxed">
              Permission is granted to temporarily download one copy of the materials (information or software) on FaridUK&apos;s Website for personal, non-commercial transitory viewing only.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              3. Disclaimer
            </h2>
            <p className="leading-relaxed">
              The materials on FaridUK&apos;s Website are provided on an &apos;as is&apos; basis. FaridUK makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              4. Limitations
            </h2>
            <p className="leading-relaxed">
              In no event shall FaridUK or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on FaridUK&apos;s Website.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              5. Accuracy of Materials
            </h2>
            <p className="leading-relaxed">
              The materials appearing on FaridUK&apos;s Website could include technical, typographical, or photographic errors. FaridUK does not warrant that any of the materials on its Website are accurate, complete or current.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              6. Links
            </h2>
            <p className="leading-relaxed">
              FaridUK has not reviewed all of the sites linked to its Website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by FaridUK of the site. Use of any such linked website is at the user&apos;s own risk.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}

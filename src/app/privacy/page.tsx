import Header from "../components/Header";
import Footer from "../components/Footer";
import ComplianceBar from "../components/ComplianceBar";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen felt-texture">
      <ComplianceBar />
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-black mb-12 silver-text">Privacy Policy</h1>
        
        <div className="prose prose-invert max-w-none text-slate-400 space-y-10">
          <p className="text-lg font-medium">
            Last updated: July 2, 2026
          </p>
          
          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              1. Introduction
            </h2>
            <p className="leading-relaxed">
              Welcome to FaridUK (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              2. Information We Collect
            </h2>
            <p className="mb-4 leading-relaxed">
              We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, when participating in activities on the Website or otherwise contacting us.
            </p>
            <p className="leading-relaxed">
              The personal information that we collect depends on the context of your interactions with us and the Website, the choices you make and the products and features you use.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              3. How We Use Your Information
            </h2>
            <p className="leading-relaxed">
              We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              4. Cookies and Tracking Technologies
            </h2>
            <p className="leading-relaxed">
              We may use cookies and similar tracking technologies (like web beacons and pixels) to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Policy.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              5. Third-Party Websites
            </h2>
            <p className="leading-relaxed">
              The Website may contain advertisements from third parties that are not affiliated with us and which may link to other websites, online services or mobile applications. We cannot guarantee the safety and privacy of data you provide to any third parties.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              6. Contact Us
            </h2>
            <p className="leading-relaxed">
              If you have questions or comments about this policy, you may email us at <a href="mailto:privacy@fariduk.com" className="text-blue-400 hover:underline">privacy@fariduk.com</a>.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}

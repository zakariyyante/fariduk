import Header from "../components/Header";
import Footer from "../components/Footer";
import ComplianceBar from "../components/ComplianceBar";

export default function CookiePolicy() {
  return (
    <main className="min-h-screen felt-texture">
      <ComplianceBar />
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-black mb-12 silver-text">Cookie Policy</h1>
        
        <div className="prose prose-invert max-w-none text-slate-400 space-y-10">
          <p className="text-lg font-medium">
            Last updated: July 2, 2026
          </p>
          
          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              What are Cookies?
            </h2>
            <p className="leading-relaxed">
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently, as well as to provide information to the owners of the site.
            </p>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              How We Use Cookies
            </h2>
            <p className="mb-6 leading-relaxed">
              We use cookies for several reasons, including:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Essential site functionality",
                "Analyzing site traffic and performance",
                "Remembering your preferences",
                "Providing relevant advertisements"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300 font-bold">
                  <span className="text-amber-500">◆</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              Types of Cookies We Use
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-200 mb-2">Necessary Cookies</h3>
                <p>These cookies are essential for the website to function and cannot be switched off in our systems.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-200 mb-2">Performance Cookies</h3>
                <p>These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site.</p>
              </div>
            </div>
          </section>

          <section className="casino-card-bg rounded-3xl p-8 md:p-10 border border-white/5">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-amber-500 rounded-full" />
              Managing Your Cookies
            </h2>
            <p className="leading-relaxed">
              Most web browsers allow some control of most cookies through the browser settings. To find out more about cookies, including how to see what cookies have been set, visit <a href="https://www.aboutcookies.org" target="_blank" className="text-blue-400 hover:underline">www.aboutcookies.org</a> or <a href="https://www.allaboutcookies.org" target="_blank" className="text-blue-400 hover:underline">www.allaboutcookies.org</a>.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}

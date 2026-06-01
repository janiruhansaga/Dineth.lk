export default function CorporateInfo() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Leading E-Waste Solutions in Sri Lanka
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            We are an ISO-certified, Central Environmental Authority (CEA) approved corporate e-waste management company dedicated to securing your data and protecting our planet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 mx-auto bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Secure Data Destruction</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Guaranteed data wiping and physical destruction of storage media to ensure your corporate information never falls into the wrong hands.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-primary-600 text-white text-center shadow-lg shadow-primary-600/20 transform md:-translate-y-4">
            <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">CEA Approved</h3>
            <p className="text-primary-50">
              Fully licensed by the Central Environmental Authority of Sri Lanka for the collection, transport, and recycling of electronic waste.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 mx-auto bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h4l2-9 5 18 2-9h5"/></svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Eco-Friendly Process</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Zero-landfill policy. We recover precious metals and ensure hazardous materials are disposed of safely and responsibly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LatestNews() {
  const news = [
    {
      id: 1,
      title: "EcoWaste Expands Corporate Recycling Facilities in Colombo",
      date: "May 15, 2026",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800",
      excerpt: "To meet the growing demand for corporate e-waste disposal, we have opened a new state-of-the-art facility equipped with advanced material recovery technology.",
    },
    {
      id: 2,
      title: "New CEA Guidelines for Battery Disposal Explained",
      date: "April 28, 2026",
      image: "https://images.unsplash.com/photo-1582213795666-41f23ecdbf47?auto=format&fit=crop&q=80&w=800",
      excerpt: "The Central Environmental Authority has issued new guidelines for industrial battery disposal. Here is what your company needs to know to stay compliant.",
    },
    {
      id: 3,
      title: "The Importance of Secure Data Destruction",
      date: "April 10, 2026",
      image: "https://images.unsplash.com/photo-1614064641913-a520faff8c8b?auto=format&fit=crop&q=80&w=800",
      excerpt: "Deleting files is not enough. Learn why physical hard drive destruction is the only 100% secure way to protect your sensitive corporate data before disposal.",
    }
  ];

  return (
    <section id="news" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Latest News & Updates
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Stay informed with our latest announcements, environmental guidelines, and corporate sustainability tips.
            </p>
          </div>
          <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 group whitespace-nowrap">
            View All News
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item) => (
            <article key={item.id} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow group">
              <div className="h-48 overflow-hidden relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-primary-600 font-medium mb-3">{item.date}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-primary-600 transition-colors cursor-pointer">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {item.excerpt}
                </p>
                <button className="text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

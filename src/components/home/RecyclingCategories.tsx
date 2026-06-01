import Image from "next/image";

export default function RecyclingCategories() {
  const categories = [
    {
      title: "Computers & Laptops",
      image: "/images/category_computers.webp",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
      items: ["Desktop PCs", "Laptops & Notebooks", "Servers & Racks", "Monitors (LCD/LED)", "Motherboards & RAM"]
    },
    {
      title: "Telephones & Mobile",
      image: "/images/category_mobile_phones.webp",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
      items: ["Smartphones", "Office Telephones", "PABX Systems", "Tablets", "Mobile Accessories"]
    },
    {
      title: "Batteries & Power",
      image: "/images/category_batteries.webp",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="6" width="12" height="16" rx="2" ry="2"/><line x1="9" y1="2" x2="15" y2="2"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>,
      items: ["UPS Batteries", "Laptop Batteries", "Industrial UPS Systems", "Power Adapters", "Server Batteries"]
    },
    {
      title: "Home Appliances",
      image: "/images/category_appliances.webp",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
      items: ["Refrigerators", "Air Conditioners", "Microwaves", "Washing Machines", "Office Printers"]
    }
  ];

  return (
    <section id="items" className="py-20 bg-gray-50 dark:bg-slate-900 border-y border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Items We Recycle
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            We accept a wide range of corporate electronic waste. If it plugs in or runs on a battery, we can likely recycle it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary-500 transition-colors group overflow-hidden flex flex-col">
              <div className="relative h-48 w-full overflow-hidden">
                <Image 
                  src={category.image} 
                  alt={category.title} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-xl flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    {category.icon}
                  </div>
                </div>
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                      <svg className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-900 mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary-600 flex items-center justify-center text-white font-bold">
                EW
              </div>
              <span className="font-bold text-xl tracking-tight text-primary-700 dark:text-primary-400">
                EcoWaste
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Professional corporate E-Waste management and recycling services in Sri Lanka. Central Environmental Authority approved.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="hover:text-primary-600 transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-primary-600 transition-colors">About Us</Link></li>
              <li><Link href="#items" className="hover:text-primary-600 transition-colors">Items We Recycle</Link></li>
              <li><Link href="#news" className="hover:text-primary-600 transition-colors">News</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>123 Recycling Way, Colombo, Sri Lanka</li>
              <li>+94 11 234 5678</li>
              <li>info@ecowaste.lk</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Admin</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/admin/login" className="hover:text-primary-600 transition-colors">Staff Login</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} EcoWaste Management. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  // Allow access to login page without session
  // But since layout wraps everything in /admin, we need to handle it carefully.
  // Actually, wait, it's better to put dashboard and cms in /admin/(protected) 
  // or just check if children route is /admin/login. Since we don't know the exact path in layout easily without headers, 
  // Let's just create a Client component Sidebar or render it conditionally.
  // Wait, I will just build a separate layout for the dashboard.
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col md:flex-row w-full">
      {/* Basic Sidebar */}
      {session && (
        <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-gray-800 p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded bg-primary-600 flex items-center justify-center text-white font-bold">EW</div>
            <span className="font-bold text-xl text-gray-900 dark:text-white">Admin Panel</span>
          </div>
          <nav className="flex flex-col gap-2 flex-1">
            <Link href="/admin/dashboard" className="px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 transition-colors">
              Pickup Requests
            </Link>
            <Link href="/admin/news" className="px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 transition-colors">
              Manage News
            </Link>
            <Link href="/admin/items" className="px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 transition-colors">
              Manage Items
            </Link>
          </nav>
          <form action="/api/auth/logout" method="POST">
            <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors">
              Sign Out
            </button>
          </form>
        </aside>
      )}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

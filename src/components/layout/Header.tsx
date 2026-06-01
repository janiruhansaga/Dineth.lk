"use client";
import Link from "next/link";
import { useModal } from "@/context/ModalContext";

export default function Header() {
  const { openPickupModal } = useModal();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md glass">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="w-8 h-8 rounded bg-primary-600 flex items-center justify-center text-white font-bold">
            EW
          </div>
          <span className="font-bold text-xl tracking-tight text-primary-700 dark:text-primary-400">
            EcoWaste
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
          <Link href="#about" className="hover:text-primary-600 transition-colors">About Us</Link>
          <Link href="#items" className="hover:text-primary-600 transition-colors">Items We Recycle</Link>
          <Link href="#news" className="hover:text-primary-600 transition-colors">News</Link>
          <Link href="#contact" className="hover:text-primary-600 transition-colors">Contact Us</Link>
        </nav>
        <div className="flex items-center gap-4">
          <button 
            onClick={openPickupModal}
            className="hidden md:inline-flex h-10 items-center justify-center rounded-md bg-primary-600 px-6 text-sm font-medium text-white shadow transition-colors hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-700 disabled:pointer-events-none disabled:opacity-50"
          >
            Schedule a Pickup
          </button>
          {/* Mobile Menu Button Placeholder */}
          <button className="md:hidden p-2 text-gray-600 dark:text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}

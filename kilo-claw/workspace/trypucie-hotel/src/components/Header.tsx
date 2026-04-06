"use client";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-heading font-bold text-primary">
          🐾 Trypucie Hotel
        </Link>
        
        <nav className="hidden md:flex gap-6">
          <Link href="/" className="hover:text-primary font-body">Strona główna</Link>
          <Link href="/o-nas" className="hover:text-primary font-body">O nas</Link>
          <Link href="/galeria" className="hover:text-primary font-body">Galeria</Link>
          <Link href="/cennik" className="hover:text-primary font-body">Cennik</Link>
          <Link href="/kontakt" className="hover:text-primary font-body">Kontakt</Link>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href="tel:606263233" className="text-primary font-bold">606 263 233</a>
        </div>

        <button 
          className="md:hidden p-2" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="text-2xl">☰</span>
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-white border-t p-4 flex flex-col gap-4">
          <Link href="/" onClick={() => setMenuOpen(false)}>Strona główna</Link>
          <Link href="/o-nas" onClick={() => setMenuOpen(false)}>O nas</Link>
          <Link href="/galeria" onClick={() => setMenuOpen(false)}>Galeria</Link>
          <Link href="/cennik" onClick={() => setMenuOpen(false)}>Cennik</Link>
          <Link href="/kontakt" onClick={() => setMenuOpen(false)}>Kontakt</Link>
        </nav>
      )}
    </header>
  );
}

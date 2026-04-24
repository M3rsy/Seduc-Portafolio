"use client";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proceso", label: "Proceso" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bg = scrolled
    ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100"
    : "bg-transparent";

  const linkCls = scrolled
    ? "text-slate-600 hover:text-blue-900 hover:bg-slate-50"
    : "text-white/80 hover:text-white hover:bg-white/10";

  const ctaCls = scrolled
    ? "bg-blue-900 text-white hover:bg-blue-800 shadow-sm"
    : "bg-white text-blue-900 hover:bg-amber-50 shadow-md";

  const logoCls = scrolled ? "text-blue-900" : "text-white";
  const accentCls = scrolled ? "text-amber-500" : "text-amber-300";
  const iconBg = scrolled ? "bg-blue-900" : "bg-white/15 border border-white/25";
  const btnCls = scrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${bg}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${iconBg}`}>
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
            </svg>
          </div>
          <span className={`font-bold text-xl tracking-tight transition-colors ${logoCls}`}>
            Academia<span className={`transition-colors ${accentCls}`}>Pro</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${linkCls}`}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a href="#contacto"
          className={`hidden md:inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${ctaCls}`}>
          Solicitar Asesoría
        </a>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} aria-label="Menú"
          className={`md:hidden p-2 rounded-lg transition-colors ${btnCls}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-white border-t border-slate-100 px-6 py-4 space-y-0.5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="flex items-center py-3 text-sm font-medium text-slate-700 hover:text-blue-900 border-b border-slate-50 last:border-0 transition-colors">
              {l.label}
            </a>
          ))}
          <div className="pt-3">
            <a href="#contacto" onClick={() => setOpen(false)}
              className="flex justify-center w-full py-3 bg-blue-900 text-white rounded-xl font-semibold text-sm">
              Solicitar Asesoría
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

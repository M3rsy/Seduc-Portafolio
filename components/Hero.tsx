const STATS = [
  { value: "500+", label: "Estudiantes Asesorados" },
  { value: "95%", label: "Tasa de Satisfacción" },
  { value: "8+", label: "Años de Experiencia" },
  { value: "50+", label: "Universidades" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dark gradient background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #090e23 0%, #0e1f45 40%, #142d60 75%, #1a3a7a 100%)" }}
      />

      {/* Soft blue glow — right side */}
      <div
        className="absolute top-0 right-0 w-2/3 h-full opacity-20"
        style={{ background: "radial-gradient(ellipse at right center, #3b82f6 0%, transparent 65%)" }}
      />

      {/* Amber glow — bottom left */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 opacity-15"
        style={{ background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)" }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-36 lg:py-44">
        <div className="flex items-center gap-20 xl:gap-24">

          {/* Left: text content */}
          <div className="flex-1">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/15 border border-amber-400/25 text-amber-300 text-xs font-semibold uppercase tracking-widest rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Asesoría Académica Profesional
            </span>

            {/* Heading */}
            <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl font-bold text-white leading-[1.08] mb-7">
              Transforma tu{" "}
              <span className="text-amber-400 italic">Futuro</span>
              <br />Académico
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-blue-100/70 leading-relaxed mb-10 max-w-xl">
              Guía experta y personalizada para estudiantes que buscan alcanzar
              la excelencia académica, desde el ingreso universitario hasta el
              posgrado y más allá.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-amber-500/25 text-base"
              >
                Comenzar Ahora
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/25 hover:border-white/50 hover:bg-white/5 text-white font-semibold rounded-xl transition-all text-base"
              >
                Ver Servicios
              </a>
            </div>

            {/* Stats */}
            <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-3xl md:text-4xl font-bold text-amber-400 tabular-nums">{s.value}</p>
                  <p className="text-xs text-blue-200/60 mt-1 leading-snug">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: decorative dashboard card — visible only on XL */}
          <div className="hidden xl:block flex-shrink-0 w-80">
            <div className="relative">
              {/* Main card */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-2xl">
                <p className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-5">
                  Progreso del Estudiante
                </p>
                {[
                  { label: "Asesoría de Tesis", pct: 87 },
                  { label: "Admisión Posgrado", pct: 92 },
                  { label: "Examen Profesional", pct: 79 },
                ].map((item) => (
                  <div key={item.label} className="mb-4 last:mb-0">
                    <div className="flex justify-between text-xs text-white/70 mb-1.5">
                      <span>{item.label}</span>
                      <span className="font-semibold text-amber-300">{item.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm">
                    M
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">María González</p>
                    <p className="text-white/50 text-xs">Asesoría activa · 3 meses</p>
                  </div>
                </div>
              </div>

              {/* Floating badge — top right */}
              <div className="absolute -top-3 -right-3 bg-emerald-500 text-white px-3 py-1.5 rounded-lg shadow-lg text-xs font-bold flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z" clipRule="evenodd" />
                </svg>
                Admitida con Beca
              </div>

              {/* Floating rating card — bottom left */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-xl px-4 py-3 shadow-2xl">
                <div className="flex text-amber-400 text-sm">★★★★★</div>
                <p className="text-slate-800 text-xs font-bold mt-0.5">Calidad Certificada</p>
                <p className="text-slate-400 text-xs">500+ reseñas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0 leading-none">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 56V28C240 0 480 56 720 28C960 0 1200 56 1440 28V56H0Z" fill="#f8fafc" />
        </svg>
      </div>
    </section>
  );
}

const HIGHLIGHTS = [
  "Asesores con títulos de posgrado en sus áreas de especialización.",
  "Metodología comprobada con más de 500 casos de éxito documentados.",
  "Seguimiento personalizado durante todo el proceso académico.",
  "Disponibilidad flexible: sesiones presenciales y en línea.",
];

const ACHIEVEMENTS = [
  { value: "98%", label: "Tasa de aprobación en exámenes de admisión" },
  { value: "#1", label: "Servicio de asesoría más recomendado de la región" },
  { value: "15+", label: "Especialidades académicas cubiertas" },
];

export default function About() {
  return (
    <section id="nosotros" className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">

          {/* Left: text */}
          <div className="flex-1 order-2 lg:order-1">
            <span className="section-label bg-amber-50 text-amber-700 mb-4">
              Sobre nosotros
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Comprometidos con tu{" "}
              <span className="text-blue-900">Excelencia Académica</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-6">
              Somos un equipo de asesores académicos con más de ocho años de
              experiencia acompañando a estudiantes en cada etapa de su camino
              educativo. Nuestra misión es brindarte las herramientas, la guía
              y la confianza necesarias para alcanzar tus metas.
            </p>
            <p className="text-slate-500 leading-relaxed mb-8">
              Creemos que cada estudiante tiene un potencial único. Por eso,
              diseñamos un plan de asesoría completamente personalizado que se
              adapta a tus necesidades, tiempos y objetivos específicos.
            </p>

            {/* Bullet points */}
            <ul className="space-y-3 mb-10">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-slate-600 text-sm leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-xl transition-all shadow-md text-sm"
            >
              Conocer al equipo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right: decorative achievement cards */}
          <div className="flex-1 order-1 lg:order-2 w-full max-w-md lg:max-w-none">
            <div className="relative">
              {/* Main background card */}
              <div
                className="rounded-3xl p-8 md:p-10"
                style={{ background: "linear-gradient(135deg, #0e1f45 0%, #1a3a7a 100%)" }}
              >
                <p className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-8">
                  Nuestros Resultados
                </p>
                <div className="space-y-6">
                  {ACHIEVEMENTS.map((a) => (
                    <div key={a.label} className="flex items-center gap-5">
                      <div className="flex-shrink-0 text-4xl font-bold text-amber-400 tabular-nums w-20">
                        {a.value}
                      </div>
                      <div className="text-sm text-blue-100/70 leading-snug">{a.label}</div>
                    </div>
                  ))}
                </div>

                {/* Team avatars */}
                <div className="mt-10 pt-6 border-t border-white/10 flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {["#3b82f6", "#8b5cf6", "#f59e0b", "#10b981"].map((color, i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full border-2 border-white/20 flex items-center justify-center text-white text-sm font-bold"
                        style={{ backgroundColor: color }}
                      >
                        {["A", "C", "L", "M"][i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Nuestro equipo de asesores</p>
                    <p className="text-white/50 text-xs">12 especialistas disponibles</p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-5 -right-5 bg-white rounded-2xl px-5 py-4 shadow-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 1L15.09 7.26L22 8.27L17 13.14L18.18 20.02L12 16.77L5.82 20.02L7 13.14L2 8.27L8.91 7.26L12 1Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">Calidad Premium</p>
                    <p className="text-slate-400 text-xs">Certificación internacional</p>
                  </div>
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="absolute -bottom-2 left-6 right-6 h-1 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

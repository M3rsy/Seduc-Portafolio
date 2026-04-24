const TESTIMONIALS = [
  {
    name: "Camila Rodríguez",
    role: "Admitida a Maestría en Derecho — UNAM",
    initials: "CR",
    color: "#3b82f6",
    stars: 5,
    quote:
      "Gracias a AcademíaPro pude estructurar mi proyecto de investigación de forma clara y convincente. Su asesoría fue clave para que me aceptaran en el programa de posgrado que siempre soñé. El equipo es altamente profesional y siempre disponible.",
  },
  {
    name: "Andrés Vega",
    role: "Examen profesional aprobado — Ingeniería Civil",
    initials: "AV",
    color: "#8b5cf6",
    stars: 5,
    quote:
      "Llevaba dos años postergando mi tesis por falta de orientación. En tres meses de asesoría con AcademíaPro logré terminarla y defenderla con éxito. La metodología que me enseñaron cambió por completo mi manera de abordar la investigación.",
  },
  {
    name: "Sofía Méndez",
    role: "Beca CONACYT — Doctorado en Ciencias",
    initials: "SM",
    color: "#10b981",
    stars: 5,
    quote:
      "La preparación para mi entrevista de beca fue impecable. Me ayudaron a refinar mi protocolo de investigación y a presentar mis logros con confianza. Sin duda, la inversión más valiosa de mi carrera académica. Los recomiendo ampliamente.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-slate-50 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="section-label bg-blue-50 text-blue-700 mb-4">
            Casos de éxito
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Lo que dicen nuestros{" "}
            <span className="text-blue-900">Estudiantes</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Historias reales de personas que transformaron su trayectoria
            académica con nuestra asesoría.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-lg transition-shadow flex flex-col"
            >
              {/* Quote icon */}
              <svg
                className="w-8 h-8 text-blue-100 mb-5"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7.5C7.5 11.515 9.015 10 10 10V8zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6.5C21.5 11.515 23.015 10 24 10V8z" />
              </svg>

              <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-7">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center gap-4 pt-5 border-t border-slate-50">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 text-sm truncate">{t.name}</p>
                  <p className="text-slate-400 text-xs truncate">{t.role}</p>
                  <div className="mt-1">
                    <Stars count={t.stars} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-14 flex flex-wrap justify-center items-center gap-8 text-slate-400 text-sm">
          {["Google Reviews: 4.9/5", "Facebook: 4.8/5", "Verified: 500+ reseñas"].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

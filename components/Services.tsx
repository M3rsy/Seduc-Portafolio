type Service = {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
};

function GradIcon({ children, from, to }: { children: React.ReactNode; from: string; to: string }) {
  return (
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-sm"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {children}
    </div>
  );
}

const SERVICES: Service[] = [
  {
    tag: "Pregrado",
    title: "Orientación Universitaria",
    description:
      "Te guiamos en la elección de carrera, universidad y proceso de admisión para que tomes las decisiones académicas más acertadas para tu perfil.",
    icon: (
      <GradIcon from="#1e3a8a" to="#3b82f6">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
        </svg>
      </GradIcon>
    ),
  },
  {
    tag: "Investigación",
    title: "Asesoría en Tesis",
    description:
      "Acompañamiento integral en todas las etapas: planteamiento del problema, metodología, redacción académica y preparación para la defensa.",
    icon: (
      <GradIcon from="#7c3aed" to="#a78bfa">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
        </svg>
      </GradIcon>
    ),
  },
  {
    tag: "Exámenes",
    title: "Preparación de Exámenes",
    description:
      "Estrategias y materiales personalizados para exámenes de admisión, certificaciones internacionales y evaluaciones universitarias clave.",
    icon: (
      <GradIcon from="#d97706" to="#fbbf24">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      </GradIcon>
    ),
  },
  {
    tag: "Posgrado",
    title: "Asesoría de Posgrado",
    description:
      "Orientación experta para maestrías y doctorados: selección de programas, postulaciones, becas, cartas de intención y preparación de entrevistas.",
    icon: (
      <GradIcon from="#0f766e" to="#2dd4bf">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" />
        </svg>
      </GradIcon>
    ),
  },
  {
    tag: "Tutorías",
    title: "Tutorías Especializadas",
    description:
      "Refuerzo académico con profesionales altamente calificados en matemáticas, ciencias, humanidades, idiomas y cada área del conocimiento.",
    icon: (
      <GradIcon from="#be185d" to="#f472b6">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      </GradIcon>
    ),
  },
  {
    tag: "Carrera",
    title: "Planificación de Carrera",
    description:
      "Diseño de rutas académicas y profesionales alineadas con tus metas, habilidades y las demandas del mercado laboral actual y futuro.",
    icon: (
      <GradIcon from="#b45309" to="#f59e0b">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 9h4v11H4zm6-5h4v16h-4zm6 8h4v8h-4z" />
        </svg>
      </GradIcon>
    ),
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-slate-50 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="section-label bg-blue-50 text-blue-700 mb-4">
            Lo que ofrecemos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Nuestros <span className="text-blue-900">Servicios</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Un acompañamiento integral para cada etapa de tu trayectoria académica,
            diseñado para llevar tu potencial al siguiente nivel.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {s.icon}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {s.tag}
                </span>
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-900 transition-colors">
                {s.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-1">{s.description}</p>
              <a
                href="#contacto"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-800 hover:text-amber-600 transition-colors"
              >
                Solicitar este servicio
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

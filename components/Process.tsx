const STEPS = [
  {
    num: "01",
    title: "Consulta Inicial",
    description:
      "Una sesión gratuita donde analizamos tu situación académica actual, tus metas a corto y largo plazo, y definimos el mejor camino para ti.",
  },
  {
    num: "02",
    title: "Plan Personalizado",
    description:
      "Diseñamos un plan de asesoría adaptado a tu perfil, con objetivos claros, cronograma de sesiones y recursos específicos para tu área.",
  },
  {
    num: "03",
    title: "Sesiones de Asesoría",
    description:
      "Realizamos sesiones presenciales o en línea con nuestros asesores especializados, brindando guía práctica y retroalimentación constante.",
  },
  {
    num: "04",
    title: "Seguimiento y Resultados",
    description:
      "Monitoreamos tu progreso, ajustamos el plan según sea necesario y celebramos contigo cada logro alcanzado en tu trayectoria académica.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Dark background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #090e23 0%, #0e1f45 50%, #142d60 100%)" }}
      />

      {/* Decorative circle */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="section-label bg-white/10 text-amber-300 border border-white/10 mb-4">
            Cómo trabajamos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestro <span className="text-amber-400">Proceso</span>
          </h2>
          <p className="text-blue-200/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Un método claro y estructurado que garantiza resultados reales
            desde el primer día de asesoría.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {STEPS.map((step, idx) => (
            <div key={step.num} className="relative flex flex-col">
              {/* Connector line (hidden on last item and on small screens) */}
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-[calc(50%+28px)] right-0 h-px border-t border-dashed border-white/20" />
              )}

              <div className="bg-white/8 border border-white/12 rounded-2xl p-6 hover:bg-white/12 transition-colors flex-1">
                {/* Number circle */}
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center mb-5">
                  <span className="font-serif text-xl font-bold text-amber-400">{step.num}</span>
                </div>

                <h3 className="font-serif text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-blue-200/60 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA at bottom */}
        <div className="mt-14 text-center">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-xl transition-all shadow-lg shadow-amber-500/25"
          >
            Iniciar mi consulta gratuita
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

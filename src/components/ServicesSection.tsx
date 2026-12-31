import { SERVICES_LIST } from '../data/propertiesData';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-wide text-[#9A7432] mb-2">
            How We Help
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
            Our Services
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Clear, practical support across residential, rental, commercial, and
          plotted real estate requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_LIST.map((service) => (
          <div
            key={service.number}
            className="bg-white border border-slate-200/90 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-shadow duration-200 hover:shadow-md hover:shadow-[#0B1F3A]/6"
          >
            <div>
              <p className="text-xs font-semibold text-[#9A7432] tabular-nums mb-3">
                {service.number}. Service
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] leading-snug mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {service.description}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
              {service.highlights.map((h, i) => (
                <span key={h} className="inline-flex items-center gap-2">
                  <span>{h}</span>
                  {i < service.highlights.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

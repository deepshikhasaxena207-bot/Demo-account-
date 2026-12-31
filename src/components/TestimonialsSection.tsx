import { DEMO_TESTIMONIALS } from '../data/propertiesData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#F3F5F9] border-y border-slate-200/80 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9A7432] mb-2">
              Demonstration Content · Sample Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
              Client Perspectives
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            The quotes below are illustrative placeholder reviews included for
            this website demonstration and do not represent verified customer
            testimonials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_TESTIMONIALS.map((t) => (
            <figure
              key={t.id}
              className="bg-white border border-slate-200/80 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#9A7432] mb-3">
                  {t.enquiryType} · Sample Demo Review
                </p>
                <blockquote className="font-display text-xl leading-snug text-[#0B1F3A] italic mb-6">
                  “{t.quote}”
                </blockquote>
              </div>
              <figcaption className="pt-4 border-t border-slate-100">
                <p className="text-sm font-semibold text-[#0B1F3A]">{t.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.role} · {t.city}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

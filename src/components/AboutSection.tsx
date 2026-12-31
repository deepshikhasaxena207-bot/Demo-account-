import { Check, Phone } from 'lucide-react';
import { TEL_HREF, PHONE_DISPLAY } from '../data/propertiesData';

const ABOUT_PILLARS = [
  {
    title: 'Professional Service',
    text: 'Structured shortlisting and organized viewing schedules tailored around your timeline.',
  },
  {
    title: 'Customer Satisfaction',
    text: 'Every recommendation prioritizes livability, utility, and budget alignment over pressure.',
  },
  {
    title: 'Transparent Communication',
    text: 'Clear listing summaries, realistic expectations, and responsive updates by phone or WhatsApp.',
  },
  {
    title: 'Property Assistance',
    text: 'Guidance across buying, selling, renting, commercial leasing, and plotted land enquiries.',
  },
  {
    title: 'Local Market Knowledge',
    text: 'Practical familiarity with neighborhood access, daily amenities, and sector layouts.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#0B1F3A] text-white py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D1AA62] mb-3">
              About Us
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.1] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Your Trusted Real Estate Partner
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-5">
              We help families, homebuyers, business owners, and landowners
              explore suitable properties, buy and sell real estate, and assess
              rental and commercial opportunities without unnecessary complexity.
            </p>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
              Whether you are evaluating an independent house, a luxury villa, a
              move-in ready apartment, a retail storefront, or a residential
              plot, our focus stays on straightforward advice and direct
              personal communication.
            </p>
          </div>

          <div>
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#B88E44] text-[#071529] text-sm font-semibold hover:bg-[#D1AA62] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Speak With Us · {PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15 flex flex-col justify-between">
          {ABOUT_PILLARS.map((item) => (
            <div
              key={item.title}
              className="py-5 sm:py-6 flex items-start gap-4"
            >
              <span className="shrink-0 w-7 h-7 rounded-full border border-[#D1AA62]/60 flex items-center justify-center text-[#D1AA62] mt-0.5">
                <Check className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

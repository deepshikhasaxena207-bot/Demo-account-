import { Phone, MessageCircle } from 'lucide-react';
import {
  BRAND_NAME,
  PHONE_NUMBER_RAW,
  TEL_HREF,
  DEFAULT_WHATSAPP_HREF,
  PROPERTY_CATEGORIES,
  type PropertyCategoryKey,
} from '../data/propertiesData';

interface FooterProps {
  onSelectCategory: (category: Exclude<PropertyCategoryKey, 'all'>) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071529] text-white/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <a
            href="#home"
            className="font-display text-2xl font-semibold text-white tracking-tight inline-block mb-3"
          >
            {BRAND_NAME}
          </a>
          <p className="text-sm text-white/65 leading-relaxed mb-5">
            Client demonstration real estate showcase covering residential
            homes, luxury villas, commercial properties, rentals, and plots.
          </p>
          <p className="text-xs text-white/50">
            All listings, prices, reviews, and office location details on this
            site are illustrative placeholders.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#home" className="hover:text-[#D1AA62] transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#properties" className="hover:text-[#D1AA62] transition-colors">
                Properties
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#D1AA62] transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#D1AA62] transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#tools" className="hover:text-[#D1AA62] transition-colors">
                Document Analyzer
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#D1AA62] transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">
            Property Categories
          </h3>
          <ul className="space-y-2.5 text-sm">
            {PROPERTY_CATEGORIES.map((cat) => (
              <li key={cat.key}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.key)}
                  className="hover:text-[#D1AA62] transition-colors text-left cursor-pointer"
                >
                  {cat.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
          <div className="space-y-3 text-sm">
            <a
              href={TEL_HREF}
              className="flex items-center gap-2.5 hover:text-[#D1AA62] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D1AA62]" aria-hidden="true" />
              <span>{PHONE_NUMBER_RAW}</span>
            </a>
            <a
              href={DEFAULT_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-[#D1AA62] transition-colors tabular-nums"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              <span>WhatsApp: {PHONE_NUMBER_RAW}</span>
            </a>
          </div>

          <div className="mt-6">
            <p className="text-xs text-white/50 mb-2">Social Channels (Placeholders)</p>
            <div className="flex items-center gap-4 text-xs text-white/65">
              <a
                href="#contact"
                className="hover:text-[#D1AA62] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href="#contact"
                className="hover:text-[#D1AA62] transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href="#contact"
                className="hover:text-[#D1AA62] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>
            © {year} {BRAND_NAME}. Demonstration website — no real listings or
            transactions.
          </p>
          <p>Direct Enquiries: {PHONE_NUMBER_RAW}</p>
        </div>
      </div>
    </footer>
  );
}

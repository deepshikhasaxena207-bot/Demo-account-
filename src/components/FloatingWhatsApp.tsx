import { MessageCircle } from 'lucide-react';
import { DEFAULT_WHATSAPP_HREF } from '../data/propertiesData';

export function FloatingWhatsApp() {
  return (
    <a
      href={DEFAULT_WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with 9045967475"
      className="fixed bottom-5 right-5 z-40 group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#071529]/30 hover:scale-105 active:scale-95 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-pulse pointer-events-none"
      />
      <MessageCircle className="w-7 h-7 relative z-10 fill-current" aria-hidden="true" />
    </a>
  );
}

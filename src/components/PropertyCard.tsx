import { useState } from 'react';
import {
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  Building2,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  type PropertyListing,
} from '../data/propertiesData';

interface PropertyCardProps {
  property: PropertyListing;
  matchPercent?: number;
  onViewDetails: (property: PropertyListing) => void;
}

export function PropertyCard({
  property,
  matchPercent,
  onViewDetails,
}: PropertyCardProps) {
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    `Hello, I am interested in the illustrative listing "${property.title}" (${property.location}, ${property.priceDisplay}). Please share more details.`
  );

  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-slate-200/80 flex flex-col transition-shadow duration-200 hover:shadow-lg hover:shadow-[#0B1F3A]/8">
      {/* Media Container */}
      <button
        type="button"
        onClick={() => onViewDetails(property)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B88E44]"
      >
        {!imgError ? (
          <img
            src={property.images[0]}
            alt={`${property.title} — ${property.type} in ${property.shortLocation}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover ${
              property.imagePosition || 'object-center'
            } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0B1F3A] to-[#1D3F6E] flex flex-col items-center justify-center p-6 text-white text-center">
            <Building2 className="w-10 h-10 text-[#D1AA62] mb-2" />
            <span className="font-display text-xl">{property.type}</span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071529]/65 to-transparent"
        />
        <span className="absolute bottom-3 left-4 text-xs font-medium text-white/95 tracking-wide">
          {property.transaction === 'Buy' ? 'For Sale' : 'For Rent'} · Demo Listing
        </span>
        {typeof matchPercent === 'number' && (
          <span className="absolute bottom-3 right-4 text-xs font-semibold text-[#D1AA62] tabular-nums">
            {matchPercent}% match
          </span>
        )}
      </button>

      {/* Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Quiet unboxed metadata line (Zero-pill discipline) */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#9A7432] mb-2">
          <span>{property.type}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-slate-500">{property.transaction}</span>
        </div>

        <h3 className="font-display text-[1.4rem] leading-snug font-semibold text-[#0B1F3A] mb-1.5">
          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="text-left hover:text-[#9A7432] transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {property.title}
          </button>
        </h3>

        <p className="flex items-center gap-1.5 text-sm text-slate-600 mb-3">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="truncate">{property.shortLocation}</span>
        </p>

        <p className="text-xl font-semibold text-[#0B1F3A] tabular-nums mb-3">
          {property.priceDisplay}
        </p>

        {/* Key Specs */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 py-3 mb-3 border-y border-slate-100 text-xs text-slate-600 tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            {property.bedrooms !== null ? `${property.bedrooms} Beds` : 'N/A Beds'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            {property.bathrooms !== null ? `${property.bathrooms} Baths` : 'N/A Baths'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            {property.areaDisplay}
          </span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
          {property.shortDescription}
        </p>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2.5 mt-auto">
          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-[#0B1F3A] text-white text-xs sm:text-sm font-semibold hover:bg-[#132D52] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md border border-[#25D366]/60 bg-[#25D366]/10 text-[#0B1F3A] text-xs sm:text-sm font-semibold hover:bg-[#25D366] hover:text-[#071529] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0 text-[#128C7E]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}

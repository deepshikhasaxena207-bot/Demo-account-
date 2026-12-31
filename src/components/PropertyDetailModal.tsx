import { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Phone,
  MessageCircle,
  Check,
  Building2,
} from 'lucide-react';
import {
  TEL_HREF,
  PHONE_DISPLAY,
  buildWhatsAppLink,
  type PropertyListing,
} from '../data/propertiesData';

interface PropertyDetailModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onEnquireSelect: (propertyTitle: string, transaction: 'Buy' | 'Rent') => void;
}

export function PropertyDetailModal({
  property,
  onClose,
  onEnquireSelect,
}: PropertyDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setImgFailed(false);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const whatsappUrl = buildWhatsAppLink(
    `Hello, I viewed the demonstration listing "${property.title}" (${property.location}, ${property.priceDisplay}) on Aurelia Estates. Please share more information.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#071529]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="sticky top-4 float-right mr-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#0B1F3A] border border-slate-200 shadow-md hover:bg-[#0B1F3A] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery */}
        <div className="clear-none">
          <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
            {!imgFailed ? (
              <img
                src={property.images[activeImageIdx] ?? property.images[0]}
                alt={`${property.title} photo ${activeImageIdx + 1}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0B1F3A] to-[#1D3F6E] flex items-center justify-center text-white">
                <Building2 className="w-12 h-12 text-[#D1AA62]" />
              </div>
            )}
            <div className="absolute bottom-4 left-5 text-xs font-medium text-white bg-[#071529]/75 backdrop-blur-sm px-3 py-1.5 rounded-md">
              Illustrative Demonstration Listing · Not Verified Availability
            </div>
          </div>

          {property.images.length > 1 && (
            <div className="flex items-center gap-3 px-6 pt-4 overflow-x-auto">
              {property.images.map((img, idx) => (
                <button
                  key={`${property.id}-img-${idx}`}
                  type="button"
                  onClick={() => {
                    setImgFailed(false);
                    setActiveImageIdx(idx);
                  }}
                  aria-label={`View gallery image ${idx + 1}`}
                  className={`shrink-0 w-24 aspect-[4/3] rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#B88E44]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${property.title} thumbnail ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-[#9A7432] mb-1.5">
                {property.type} · For {property.transaction}
              </p>
              <h2
                id="property-modal-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight"
              >
                {property.title}
              </h2>
              <p className="flex items-center gap-1.5 text-sm text-slate-600 mt-2">
                <MapPin className="w-4 h-4 text-[#9A7432] shrink-0" aria-hidden="true" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="md:text-right shrink-0">
              <p className="text-xs text-slate-500 mb-0.5">Indicative Price</p>
              <p className="text-2xl sm:text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                {property.priceDisplay}
              </p>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-3 gap-4 py-4 px-5 bg-[#FAFBFD] rounded-xl border border-slate-200/80 tabular-nums">
            <div className="flex items-center gap-3">
              <BedDouble className="w-5 h-5 text-[#9A7432] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500">Bedrooms</p>
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  {property.bedrooms !== null ? property.bedrooms : 'Not applicable'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Bath className="w-5 h-5 text-[#9A7432] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500">Bathrooms</p>
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  {property.bathrooms !== null ? property.bathrooms : 'Not applicable'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Maximize2 className="w-5 h-5 text-[#9A7432] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-slate-500">Property Area</p>
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  {property.areaDisplay}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A] mb-2">
              Property Overview
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {property.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                Property Features
              </h3>
              <ul className="space-y-2">
                {property.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check
                      className="w-4 h-4 text-[#9A7432] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                Nearby Facilities (Illustrative)
              </h3>
              <ul className="space-y-2">
                {property.nearbyFacilities.map((fac) => (
                  <li
                    key={fac}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <MapPin
                      className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <a
              href={TEL_HREF}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Contact Dealer · {PHONE_DISPLAY}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#25D366] text-[#071529] text-sm font-semibold hover:brightness-105 transition"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onEnquireSelect(property.title, property.transaction);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-slate-300 text-[#0B1F3A] text-sm font-semibold hover:border-[#B88E44] transition-colors cursor-pointer"
            >
              Prefill Enquiry Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

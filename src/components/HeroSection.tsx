import { useRef, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Search,
  MapPin,
  ArrowDownRight,
  ImagePlus,
  X,
  Loader2,
} from 'lucide-react';
import {
  HERO_IMAGE,
  TEL_HREF,
  DEFAULT_WHATSAPP_HREF,
  type PropertyType,
} from '../data/propertiesData';

interface HeroSectionProps {
  locationQuery: string;
  onLocationChange: (v: string) => void;
  selectedType: PropertyType | 'All';
  onTypeChange: (v: PropertyType | 'All') => void;
  transaction: 'All' | 'Buy' | 'Rent';
  onTransactionChange: (v: 'All' | 'Buy' | 'Rent') => void;
  onStandardSearch: () => void;
  onSmartSearch: (query: string, imageFile: File | null) => Promise<void>;
  isSmartSearching: boolean;
  smartSearchError: string | null;
}

const PROPERTY_TYPE_OPTIONS: Array<PropertyType | 'All'> = [
  'All',
  'Luxury Villa',
  'Apartment',
  'Independent House',
  'Commercial Office',
  'Commercial Shop',
  'Residential Plot',
  'Agricultural Land',
];

export function HeroSection({
  locationQuery,
  onLocationChange,
  selectedType,
  onTypeChange,
  transaction,
  onTransactionChange,
  onStandardSearch,
  onSmartSearch,
  isSmartSearching,
  smartSearchError,
}: HeroSectionProps) {
  const [searchMode, setSearchMode] = useState<'filter' | 'smart'>('filter');
  const [smartPrompt, setSmartPrompt] = useState('');
  const [refImage, setRefImage] = useState<File | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchMode === 'smart') {
      void onSmartSearch(smartPrompt, refImage);
    } else {
      onStandardSearch();
    }
  };

  const handlePickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setRefImage(file);
  };

  return (
    <section
      id="home"
      className="relative bg-[#0B1F3A] text-white overflow-x-clip"
    >
      {/* Background Architectural Photograph + Measured Scrim */}
      <div className="relative min-h-[560px] lg:min-h-[640px] flex flex-col justify-center">
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Luxury modern architectural villa illuminated at twilight with infinity reflecting pool"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#071529] via-[#0B1F3A] to-[#1D3F6E]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071529]/90 via-[#0B1F3A]/68 to-[#071529]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071529]/90 via-transparent to-[#071529]/30"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-16 pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D1AA62] mb-4">
              Residential Residences · Commercial Spaces · Land &amp; Plots
            </p>
            <h1
              className="font-display font-semibold text-white leading-[1.06] tracking-tight mb-5"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              Find Your Perfect Property With Us
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-8">
              Your trusted partner for buying, selling and renting properties.
              Explore curated demonstration listings and connect directly with
              our advisory desk by phone or WhatsApp.
            </p>

            {/* Three Prominent CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#properties"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#B88E44] text-[#071529] text-sm font-semibold hover:bg-[#D1AA62] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Properties</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white/10 border border-white/30 text-white text-sm font-semibold backdrop-blur-sm hover:bg-white hover:text-[#0B1F3A] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D1AA62]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={DEFAULT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#25D366] text-[#071529] text-sm font-semibold hover:brightness-105 transition duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Integrated Search Panel */}
          <div className="mt-12 lg:mt-14 bg-white text-[#0B1F3A] rounded-xl shadow-2xl shadow-[#071529]/30 p-4 sm:p-6 max-w-5xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
              <div
                role="tablist"
                aria-label="Search Mode"
                className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={searchMode === 'filter'}
                  onClick={() => setSearchMode('filter')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                    searchMode === 'filter'
                      ? 'bg-white text-[#0B1F3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  Filter Search
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={searchMode === 'smart'}
                  onClick={() => setSearchMode('smart')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                    searchMode === 'smart'
                      ? 'bg-white text-[#0B1F3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  Smart Match
                </button>
              </div>

              {/* Buy / Rent Segmented Toggle */}
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
                {(['All', 'Buy', 'Rent'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onTransactionChange(option)}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                      transaction === option
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {option === 'All' ? 'Buy & Rent' : option}
                  </button>
                ))}
              </div>
            </div>

            {searchMode === 'filter' ? (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end"
              >
                <div className="md:col-span-5">
                  <label
                    htmlFor="hero-location"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Location or Keyword
                  </label>
                  <div className="relative">
                    <MapPin
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-location"
                      type="text"
                      value={locationQuery}
                      onChange={(e) => onLocationChange(e.target.value)}
                      placeholder="e.g. Sector 44, Sector 18, Greater Noida"
                      className="w-full h-11 pl-10 pr-4 rounded-md border border-slate-300 bg-[#FAFBFD] text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                    />
                  </div>
                </div>

                <div className="md:col-span-4">
                  <label
                    htmlFor="hero-type"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Property Type
                  </label>
                  <select
                    id="hero-type"
                    value={selectedType}
                    onChange={(e) =>
                      onTypeChange(e.target.value as PropertyType | 'All')
                    }
                    className="w-full h-11 px-3.5 rounded-md border border-slate-300 bg-[#FAFBFD] text-sm text-[#0B1F3A] focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                  >
                    {PROPERTY_TYPE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t === 'All' ? 'All Property Types' : t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-3">
                  <button
                    type="submit"
                    className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <span>Search Properties</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
                  <div className="md:col-span-7">
                    <label
                      htmlFor="hero-smart-query"
                      className="block text-xs font-semibold text-slate-600 mb-1.5"
                    >
                      Describe what you are looking for
                    </label>
                    <input
                      id="hero-smart-query"
                      type="text"
                      value={smartPrompt}
                      onChange={(e) => setSmartPrompt(e.target.value)}
                      placeholder="e.g. Peaceful family villa with garden near schools, or corner retail shop"
                      className="w-full h-11 px-4 rounded-md border border-slate-300 bg-[#FAFBFD] text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePickImage}
                      className="hidden"
                      aria-label="Attach reference photo"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full h-11 inline-flex items-center justify-center gap-2 px-3 rounded-md border border-slate-300 bg-white text-xs font-semibold text-[#0B1F3A] hover:border-[#B88E44] transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4 text-[#9A7432]" aria-hidden="true" />
                      <span className="truncate">
                        {refImage ? refImage.name : 'Add Photo'}
                      </span>
                    </button>
                  </div>
                  <div className="md:col-span-3">
                    <button
                      type="submit"
                      disabled={isSmartSearching}
                      className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {isSmartSearching ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Search className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>{isSmartSearching ? 'Matching…' : 'Find Matches'}</span>
                    </button>
                  </div>
                </div>
                {refImage && (
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <span>Reference photo attached: {refImage.name}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setRefImage(null);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="inline-flex items-center gap-1 text-[#0B1F3A] underline hover:text-[#9A7432]"
                    >
                      <X className="w-3 h-3" />
                      Remove
                    </button>
                  </div>
                )}
                {smartSearchError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                    {smartSearchError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

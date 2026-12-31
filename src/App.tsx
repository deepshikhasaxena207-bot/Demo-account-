import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, SearchX } from 'lucide-react';
import {
  DEMO_PROPERTIES,
  type PropertyCategoryKey,
  type PropertyListing,
  type PropertyType,
} from './data/propertiesData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PropertyCategories } from './components/PropertyCategories';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { PropertyToolsSection } from './components/PropertyToolsSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const CATEGORY_TABS: Array<{ key: PropertyCategoryKey; label: string }> = [
  { key: 'all', label: 'All Listings' },
  { key: 'buy', label: 'Buy' },
  { key: 'rent', label: 'Rent' },
  { key: 'luxury', label: 'Luxury Homes' },
  { key: 'commercial', label: 'Commercial' },
  { key: 'plots', label: 'Plots & Land' },
];

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Filters & search state
  const [activeCategory, setActiveCategory] = useState<PropertyCategoryKey>('all');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedType, setSelectedType] = useState<PropertyType | 'All'>('All');
  const [transaction, setTransaction] = useState<'All' | 'Buy' | 'Rent'>('All');

  // Semantic match state (gemini-embedding-2)
  const [isSmartSearching, setIsSmartSearching] = useState(false);
  const [smartSearchError, setSmartSearchError] = useState<string | null>(null);
  const [smartMatchLabel, setSmartMatchLabel] = useState<string | null>(null);
  const [smartScores, setSmartScores] = useState<Record<string, number> | null>(null);

  // Modal & Enquiry prefill
  const [activeProperty, setActiveProperty] = useState<PropertyListing | null>(null);
  const [prefillProperty, setPrefillProperty] = useState<string | undefined>(undefined);
  const [prefillTransaction, setPrefillTransaction] = useState<'Buy' | 'Rent' | undefined>(
    undefined
  );

  // Listen for Demo Key Google Maps quota errors at root level
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setLocationQuery('');
    setSelectedType('All');
    setTransaction('All');
    setSmartScores(null);
    setSmartMatchLabel(null);
    setSmartSearchError(null);
  };

  const handleCategorySelect = (category: Exclude<PropertyCategoryKey, 'all'>) => {
    setSmartScores(null);
    setSmartMatchLabel(null);
    setSelectedType('All');
    setLocationQuery('');
    setActiveCategory(category);
    if (category === 'buy') setTransaction('Buy');
    else if (category === 'rent') setTransaction('Rent');
    else setTransaction('All');
    scrollToSection('properties');
  };

  const handleStandardSearch = () => {
    setSmartScores(null);
    setSmartMatchLabel(null);
    setSmartSearchError(null);
    setActiveCategory('all');
    scrollToSection('properties');
  };

  const handleSmartSearch = async (query: string, imageFile: File | null) => {
    if (!query.trim() && !imageFile) {
      setSmartSearchError('Enter a description or attach a photo to find matching properties.');
      return;
    }

    setIsSmartSearching(true);
    setSmartSearchError(null);

    try {
      const formData = new FormData();
      if (query.trim()) formData.append('query', query.trim());
      formData.append('transaction', transaction);
      if (imageFile) formData.append('image', imageFile);

      const res = await fetch('/api/semantic-match', {
        method: 'POST',
        body: formData,
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Smart Match requires the full-stack server. Use Filter Search on static hosting like GitHub Pages.'
        );
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not compute property matches.');
      }

      const nextScores: Record<string, number> = {};
      for (const item of data.matches ?? []) {
        if (item && typeof item.id === 'string' && typeof item.matchPercent === 'number') {
          nextScores[item.id] = item.matchPercent;
        }
      }

      setSmartScores(nextScores);
      setSmartMatchLabel(
        query.trim()
          ? `"${query.trim()}"${imageFile ? ' + reference photo' : ''}`
          : 'Uploaded reference photo'
      );
      setActiveCategory('all');
      setSelectedType('All');
      setLocationQuery('');
      scrollToSection('properties');
    } catch (err) {
      setSmartSearchError(err instanceof Error ? err.message : 'Matching failed.');
    } finally {
      setIsSmartSearching(false);
    }
  };

  const handleEnquireSelect = (title: string, deal: 'Buy' | 'Rent') => {
    setPrefillProperty(title);
    setPrefillTransaction(deal);
    scrollToSection('contact');
  };

  const filteredProperties = useMemo(() => {
    let list = DEMO_PROPERTIES.slice();

    if (transaction !== 'All') {
      list = list.filter((p) => p.transaction === transaction);
    }

    if (activeCategory !== 'all') {
      if (activeCategory === 'buy') list = list.filter((p) => p.transaction === 'Buy');
      else if (activeCategory === 'rent') list = list.filter((p) => p.transaction === 'Rent');
      else if (activeCategory === 'luxury') list = list.filter((p) => p.isLuxury);
      else list = list.filter((p) => p.category === activeCategory);
    }

    if (selectedType !== 'All') {
      list = list.filter((p) => p.type === selectedType);
    }

    const q = locationQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.location.toLowerCase().includes(q) ||
          p.shortLocation.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (smartScores) {
      list.sort((a, b) => (smartScores[b.id] ?? 0) - (smartScores[a.id] ?? 0));
    }

    return list;
  }, [activeCategory, locationQuery, selectedType, transaction, smartScores]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedType !== 'All' ||
    transaction !== 'All' ||
    locationQuery.trim().length > 0 ||
    smartScores !== null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#0B1F3A]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main className="flex-1">
        <HeroSection
          locationQuery={locationQuery}
          onLocationChange={(v) => {
            setLocationQuery(v);
            setSmartScores(null);
            setSmartMatchLabel(null);
          }}
          selectedType={selectedType}
          onTypeChange={(v) => {
            setSelectedType(v);
            setSmartScores(null);
            setSmartMatchLabel(null);
          }}
          transaction={transaction}
          onTransactionChange={(v) => setTransaction(v)}
          onStandardSearch={handleStandardSearch}
          onSmartSearch={handleSmartSearch}
          isSmartSearching={isSmartSearching}
          smartSearchError={smartSearchError}
        />

        <PropertyCategories onSelectCategory={handleCategorySelect} />

        {/* Featured Properties Grid */}
        <section
          id="properties"
          className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-20 sm:pb-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#9A7432] mb-2">
                Illustrative Demonstration Portfolio · Sample Listings Only
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
                Featured Properties
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.key);
                    if (tab.key === 'all') setTransaction('All');
                    else if (tab.key === 'buy') setTransaction('Buy');
                    else if (tab.key === 'rent') setTransaction('Rent');
                  }}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategory === tab.key
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#B88E44] hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Results Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-slate-200 text-xs sm:text-sm text-slate-600">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#0B1F3A] tabular-nums">
                {filteredProperties.length}{' '}
                {filteredProperties.length === 1 ? 'listing' : 'listings'}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Illustrative demonstration data, not verified availability</span>
              {smartMatchLabel && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-medium text-[#9A7432]">
                    Ranked by similarity to {smartMatchLabel}
                  </span>
                </>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#9A7432] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  matchPercent={smartScores ? smartScores[property.id] : undefined}
                  onViewDetails={setActiveProperty}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl py-16 px-6 text-center">
              <SearchX className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-2">
                No matching properties found
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-5">
                Try clearing the location keyword or switching to all property
                types to explore our full illustrative showcase.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Show All Listings</span>
              </button>
            </div>
          )}
        </section>

        <PropertyToolsSection />

        <AboutSection />

        <ServicesSection />

        <TestimonialsSection />

        <ContactSection
          prefillProperty={prefillProperty}
          prefillTransaction={prefillTransaction}
          onSelectProperty={setActiveProperty}
        />
      </main>

      <Footer onSelectCategory={handleCategorySelect} />

      <FloatingWhatsApp />

      <PropertyDetailModal
        property={activeProperty}
        onClose={() => setActiveProperty(null)}
        onEnquireSelect={handleEnquireSelect}
      />
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
import {
  PROPERTY_CATEGORIES,
  type PropertyCategoryKey,
} from '../data/propertiesData';

interface PropertyCategoriesProps {
  onSelectCategory: (category: Exclude<PropertyCategoryKey, 'all'>) => void;
}

export function PropertyCategories({ onSelectCategory }: PropertyCategoriesProps) {
  return (
    <section
      id="categories"
      className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#9A7432] mb-2">
            Explore by Segment
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
            Property Categories
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Select a category to filter our illustrative showcase across
          residential homes, rentals, commercial spaces, and land parcels.
        </p>
      </div>

      {/* Asymmetric editorial layout: 2 spacious top tiles + 3 balanced bottom tiles */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {PROPERTY_CATEGORIES.map((cat, index) => {
          const spanClass = index < 2 ? 'md:col-span-3 aspect-[16/10]' : 'md:col-span-2 aspect-[4/3]';
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              className={`group relative rounded-xl overflow-hidden text-left bg-[#0B1F3A] ${spanClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88E44] cursor-pointer`}
            >
              <img
                src={cat.image}
                alt={cat.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071529]/90 via-[#071529]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end">
                <span className="text-xs font-medium text-[#D1AA62] mb-1">
                  {cat.countLabel}
                </span>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-white leading-tight">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-1 line-clamp-2">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white group-hover:bg-[#B88E44] group-hover:text-[#071529] group-hover:border-[#B88E44] transition-colors">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

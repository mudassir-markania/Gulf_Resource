'use client';

import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ASSETS,
  INSTRUMENT_FILTERS,
  type InstrumentFilter,
  LAB_INSTRUMENTS,
} from '@/lib/catalog';
import { AddToCartButton } from './AddToCartButton';

const CATEGORY_VALUE = 'Laboratory Tools & Instruments';

const CATEGORY_LABELS: Record<Exclude<InstrumentFilter, 'all'>, string> = {
  testing: 'Testing & Mechanical',
  thermal: 'Thermal, Vacuum & Reactors',
  analytical: 'Analytical & Optical',
  moulds: 'Moulds, Frames & Support',
};

export function InstrumentCatalogue() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<InstrumentFilter>('all');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return LAB_INSTRUMENTS.filter((item) => {
      const matchesFilter =
        activeFilter === 'all' || item.category === activeFilter;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        CATEGORY_LABELS[item.category].toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-outline-variant bg-surface-container-low p-5 space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-outline"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search instruments (e.g. balance, furnace, pH)..."
              aria-label="Search laboratory instruments"
              className="block w-full rounded-lg border border-outline-variant bg-surface py-2.5 pl-10 pr-9 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-outline hover:text-on-surface cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-sm text-on-surface-variant">
            <SlidersHorizontal className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              Showing <strong className="text-on-surface">{filtered.length}</strong> of{' '}
              {LAB_INSTRUMENTS.length} instruments
            </span>
          </div>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter instruments by category"
        >
          {INSTRUMENT_FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={active}
                className={`rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-primary bg-primary text-white shadow-xs'
                    : 'border-outline-variant bg-surface text-on-surface-variant hover:border-primary/40 hover:text-primary'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-outline-variant bg-surface p-12 text-center">
          <p className="font-title text-lg font-semibold text-on-surface">
            No matching instruments found
          </p>
          <p className="mt-1.5 text-sm text-on-surface-variant">
            Try clearing your search term or selecting &ldquo;All Instruments&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveFilter('all');
            }}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep-navy cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col justify-between rounded-xl border border-outline-variant bg-surface p-5 transition-all hover:border-primary/40 hover:shadow-md"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-secondary-blue">
                  {CATEGORY_LABELS[item.category]}
                </p>
                <h3 className="mt-1.5 font-title text-[16px] font-semibold text-deep-navy">
                  {item.name}
                </h3>
              </div>
              <div className="mt-4 border-t border-outline-variant/60 pt-3">
                <AddToCartButton
                  name={item.name}
                  category={CATEGORY_VALUE}
                  image={ASSETS.catLabInstruments}
                  subCategory={CATEGORY_LABELS[item.category]}
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

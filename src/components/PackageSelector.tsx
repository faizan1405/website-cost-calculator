import { Check, Clock, Layers, Sparkles } from 'lucide-react';
import { type PackageId, WEBSITE_PACKAGES } from '../data/pricingData';
import { formatINR } from '../utils/calculator';

interface PackageSelectorProps {
  selectedPackageId: PackageId;
  onSelect: (id: PackageId) => void;
}

export function PackageSelector({ selectedPackageId, onSelect }: PackageSelectorProps) {
  return (
    <section aria-labelledby="package-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
            Step 1 — Core Foundation
          </span>
          <h2 id="package-heading" className="font-display text-xl font-bold text-slate-900">
            Select Website Package
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Three fixed website prices • 50 initial products &amp; 6 months support included
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {WEBSITE_PACKAGES.map((pkg) => {
          const isSelected = pkg.id === selectedPackageId;
          const isFeatured = Boolean(pkg.featured);

          return (
            <button
              key={pkg.id}
              type="button"
              onClick={() => onSelect(pkg.id)}
              aria-pressed={isSelected}
              className={`group relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                isSelected
                  ? 'border-teal-600 bg-slate-900 text-white shadow-lg shadow-slate-900/15 ring-1 ring-teal-500'
                  : isFeatured
                    ? 'border-slate-300 bg-white text-slate-900 hover:border-teal-500 hover:shadow-md'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-teal-400 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold tracking-wider uppercase ${
                      isSelected ? 'text-teal-300' : 'text-teal-700'
                    }`}
                  >
                    {pkg.name}
                  </span>

                  {isFeatured && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        isSelected
                          ? 'bg-teal-500/20 text-teal-200'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold tabular-nums tracking-tight">
                    {formatINR(pkg.price)}
                  </span>
                </div>
                <p
                  className={`mt-0.5 text-sm font-medium ${
                    isSelected ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div
                  className={`mt-4 flex flex-wrap gap-2 border-t pt-3 text-xs ${
                    isSelected ? 'border-slate-700 text-slate-300' : 'border-slate-100 text-slate-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5 text-teal-500" />
                    {pkg.pagesLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-teal-500" />
                    {pkg.deliveryDays}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed">
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isSelected ? 'text-teal-400' : 'text-teal-600'
                        }`}
                      />
                      <span className={isSelected ? 'text-slate-200' : 'text-slate-600'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`mt-5 flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold ${
                  isSelected
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-700 group-hover:bg-teal-50 group-hover:text-teal-800'
                }`}
              >
                <span>{isSelected ? 'Selected Package' : `Choose ${pkg.name}`}</span>
                {isSelected && <Check className="h-4 w-4" />}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

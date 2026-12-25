import { ArrowDown, ArrowRight, Check, Clock, Layers, Sparkles, TableProperties } from 'lucide-react';
import { motion } from 'motion/react';
import { type PackageId, WEBSITE_PACKAGES } from '../../data/pricingData';
import { formatINR } from '../../utils/calculator';

interface StepPackagePageProps {
  selectedPackageId: PackageId;
  onSelectAndNext: (id: PackageId) => void;
  onOpenReference: () => void;
}

export function StepPackagePage({
  selectedPackageId,
  onSelectAndNext,
  onOpenReference,
}: StepPackagePageProps) {
  return (
    <section aria-labelledby="step1-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold tracking-wider text-teal-800 uppercase">
            Step 1 of 5
          </span>
          <h1 id="step1-heading" className="font-display mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Choose Your Website Package
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Click any package below to select it and move straight to the next step.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenReference}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-teal-600/20 ring-2 ring-teal-500/20 transition hover:from-teal-700 hover:to-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <TableProperties className="h-4 w-4 text-teal-200" />
          <span>Compare All 22 Features</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {WEBSITE_PACKAGES.map((pkg, idx) => {
          const isSelected = pkg.id === selectedPackageId;
          const isFeatured = Boolean(pkg.featured);

          return (
            <motion.button
              key={pkg.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectAndNext(pkg.id)}
              aria-pressed={isSelected}
              className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                isFeatured
                  ? 'border-slate-800 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white shadow-xl shadow-slate-900/15'
                  : isSelected
                    ? 'border-teal-500 bg-white text-slate-900 shadow-lg ring-2 ring-teal-500/30'
                    : 'border-slate-200/90 bg-white text-slate-900 shadow-sm hover:border-teal-400 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold tracking-wider uppercase ${
                      isFeatured ? 'text-teal-400' : 'text-teal-700'
                    }`}
                  >
                    {pkg.name}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {isFeatured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-teal-300">
                        <Sparkles className="h-3 w-3" />
                        Recommended
                      </span>
                    )}
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        <Check className="h-3 w-3" />
                        Selected
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-3 font-display text-4xl font-extrabold tabular-nums tracking-tight">
                  {formatINR(pkg.price)}
                </div>
                <p
                  className={`mt-1 text-sm font-medium ${
                    isFeatured ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div
                  className={`mt-4 flex flex-wrap gap-3 border-t pt-3.5 text-xs ${
                    isFeatured ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-teal-500" />
                    {pkg.pagesLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-teal-500" />
                    {pkg.deliveryDays}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed">
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isFeatured ? 'text-teal-400' : 'text-teal-600'
                        }`}
                      />
                      <span className={isFeatured ? 'text-slate-200' : 'text-slate-600'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`mt-6 flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  isFeatured
                    ? 'bg-teal-500 text-slate-950 group-hover:bg-teal-400'
                    : 'bg-slate-100 text-slate-800 group-hover:bg-teal-600 group-hover:text-white'
                }`}
              >
                <span>Select {pkg.name} &amp; Continue</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

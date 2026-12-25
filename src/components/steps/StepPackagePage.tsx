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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-[#F5F2EB] px-3 py-1 text-xs font-bold tracking-wider text-[#5C4520] uppercase">
            Step 1 of 5
          </span>
          <h1 id="step1-heading" className="font-display mt-2 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            Choose Your Website Package
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Click any package below to select it and move straight to the next step.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenReference}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#121316] via-[#1C1D21] to-[#96773F] px-4 py-2 text-xs font-bold text-white shadow-md shadow-amber-900/15 ring-2 ring-[#B8965A]/25 transition hover:from-[#1C1D21] hover:to-[#B8965A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A]"
        >
          <TableProperties className="h-4 w-4 text-[#B8965A]" />
          <span>Compare All 22 Features</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#D4B475]" />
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
              className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] focus-visible:ring-offset-2 ${
                isFeatured
                  ? 'border-neutral-800 bg-gradient-to-b from-neutral-900 via-neutral-950 to-black text-white shadow-xl shadow-neutral-900/20'
                  : isSelected
                    ? 'border-[#B8965A] bg-white text-neutral-900 shadow-lg ring-2 ring-[#B8965A]/30'
                    : 'border-stone-200 bg-white text-neutral-900 shadow-sm hover:border-[#B8965A] hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold tracking-wider uppercase ${
                      isFeatured ? 'text-[#B8965A]' : 'text-[#96773F]'
                    }`}
                  >
                    {pkg.name}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {isFeatured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F2EB]0/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#D4B475]">
                        <Sparkles className="h-3 w-3" />
                        Recommended
                      </span>
                    )}
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#B8965A] px-2 py-0.5 text-[10px] font-bold text-white">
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
                    isFeatured ? 'text-neutral-300' : 'text-neutral-500'
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div
                  className={`mt-4 flex flex-wrap gap-3 border-t pt-3.5 text-xs ${
                    isFeatured ? 'border-neutral-800 text-neutral-300' : 'border-stone-100 text-neutral-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-[#B8965A]" />
                    {pkg.pagesLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#B8965A]" />
                    {pkg.deliveryDays}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed">
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isFeatured ? 'text-[#B8965A]' : 'text-[#96773F]'
                        }`}
                      />
                      <span className={isFeatured ? 'text-neutral-200' : 'text-neutral-600'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`mt-6 flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  isFeatured
                    ? 'bg-gradient-to-r from-[#B8965A] to-[#D4B475] text-neutral-950 group-group-hover:from-[#C9A86A] group-hover:to-[#DFC186]'
                    : 'bg-stone-100 text-neutral-800 group-hover:bg-[#121316] group-hover:text-[#B8965A]'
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

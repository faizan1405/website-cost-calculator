import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { ADMIN_PANELS, type AdminPanelId } from '../../data/pricingData';
import { formatINR } from '../../utils/calculator';

interface StepAdminPageProps {
  selectedAdminId: AdminPanelId;
  onSelectAndNext: (id: AdminPanelId) => void;
  onBack: () => void;
  onNext: () => void;
}

export function StepAdminPage({
  selectedAdminId,
  onSelectAndNext,
  onBack,
  onNext,
}: StepAdminPageProps) {
  return (
    <section aria-labelledby="step2-heading" className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold tracking-wider text-amber-900 uppercase">
          Step 2 of 5
        </span>
        <h1 id="step2-heading" className="font-display mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Do You Need an Admin Panel?
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Choose if you want a dashboard to add, edit, or manage your products, banners, and enquiries yourself.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ADMIN_PANELS.map((panel, idx) => {
          const isSelected = panel.id === selectedAdminId;
          return (
            <motion.button
              key={panel.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectAndNext(panel.id)}
              aria-pressed={isSelected}
              className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                isSelected
                  ? 'border-amber-600 bg-gradient-to-b from-teal-50/90 to-white shadow-md ring-2 ring-amber-500/30'
                  : 'border-slate-200 bg-white shadow-xs hover:border-amber-400 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-slate-900">{panel.name}</span>
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition ${
                      isSelected
                        ? 'border-amber-600 bg-amber-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" />}
                  </div>
                </div>

                <div className="mt-2 font-display text-3xl font-extrabold text-amber-700 tabular-nums">
                  {panel.price === 0 ? '₹0' : formatINR(panel.price)}
                </div>
                <div className="text-xs font-medium text-slate-500">
                  {panel.price === 0 ? 'Included / No extra cost' : 'One-time add-on'}
                </div>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {panel.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-600">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`mt-5 flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  isSelected
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-700 group-hover:bg-amber-600 group-hover:text-white'
                }`}
              >
                <span>Select &amp; Continue</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Navigation Footer */}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Packages
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-neutral-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-neutral-800 sm:w-auto"
        >
          Continue to Integrations
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { INTEGRATIONS, INTEGRATION_PRICE } from '../../data/pricingData';
import { formatINR } from '../../utils/calculator';

interface StepIntegrationsPageProps {
  selectedIntegrations: string[];
  onToggleIntegration: (id: string) => void;
  onClearIntegrations: () => void;
  onBack: () => void;
  onNext: () => void;
}

export function StepIntegrationsPage({
  selectedIntegrations,
  onToggleIntegration,
  onClearIntegrations,
  onBack,
  onNext,
}: StepIntegrationsPageProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INTEGRATIONS;
    return INTEGRATIONS.filter(
      (item) => item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section aria-labelledby="step3-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold tracking-wider text-[#5C4520] uppercase">
            Step 3 of 5
          </span>
          <h1 id="step3-heading" className="font-display mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Select Third-Party Integrations
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Optional add-ons at <strong className="text-slate-900">{formatINR(INTEGRATION_PRICE)}</strong> each. Pick any tools your business needs, or skip to continue.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedIntegrations.length > 0 && (
            <button
              type="button"
              onClick={onClearIntegrations}
              className="rounded-xl border border-[#E5DFD3] bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Clear ({selectedIntegrations.length})
            </button>
          )}
          <span className="rounded-full bg-[#B8965A] px-3.5 py-1.5 text-xs font-bold text-white tabular-nums shadow-xs">
            {selectedIntegrations.length} selected •{' '}
            {formatINR(selectedIntegrations.length * INTEGRATION_PRICE)}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-xs sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search integrations (e.g. Payment, WhatsApp, CRM, Analytics)..."
            aria-label="Search integrations"
            className="w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#B8965A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B8965A]/20"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const checked = selectedIntegrations.includes(item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => onToggleIntegration(item.id)}
                aria-pressed={checked}
                className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] ${
                  checked
                    ? 'border-[#B8965A] bg-[#F5F2EB] text-slate-900 ring-1 ring-[#B8965A]'
                    : 'border-[#E5DFD3] bg-white text-slate-700 hover:border-[#D4B475] hover:bg-[#FAF8F4]'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{item.name}</div>
                  <div className="text-[11px] text-slate-500">{item.category}</div>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-slate-800 tabular-nums">
                    {formatINR(item.price)}
                  </span>
                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-md border transition ${
                      checked
                        ? 'border-[#B8965A] bg-[#B8965A] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Fixed rate applies to each standard integration or setup. Custom API development, complex ERP
          workflows, or expanded functionality are separately scoped. Provider fees, licences, and
          subscriptions are paid by the client.
        </p>
      </div>

      {/* Navigation Footer */}
      <div className="flex flex-col-reverse gap-3 border-t border-[#E5DFD3] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-[#FAF8F4] sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Admin Panel
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#B8965A] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#96773F] sm:w-auto"
        >
          {selectedIntegrations.length === 0 ? 'Skip & Continue' : 'Continue to Products & Revisions'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

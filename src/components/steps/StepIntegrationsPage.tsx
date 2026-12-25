import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Info, Search, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { INTEGRATIONS, INTEGRATION_PRICE, type IntegrationOption } from '../../data/pricingData';
import { formatINR } from '../../utils/calculator';

interface StepIntegrationsPageProps {
  selectedIntegrations: string[];
  onToggleIntegration: (id: string) => void;
  onClearIntegrations: () => void;
  onBack: () => void;
  onNext: () => void;
}

const CATEGORIES: Array<'All' | IntegrationOption['category']> = [
  'All',
  'Payments & Commerce',
  'Communication & Booking',
  'Marketing & CRM',
  'Analytics & Tracking',
  'Automation & Trust',
];

export function StepIntegrationsPage({
  selectedIntegrations,
  onToggleIntegration,
  onClearIntegrations,
  onBack,
  onNext,
}: StepIntegrationsPageProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | IntegrationOption['category']>('All');
  const [openInfoId, setOpenInfoId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTEGRATIONS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <section aria-labelledby="step3-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold tracking-wider text-[#7A5E2E] uppercase">
            Step 3 of 5
          </span>
          <h1 id="step3-heading" className="font-display mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Select Third-Party Integrations
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Optional add-ons at <strong className="text-slate-900">{formatINR(INTEGRATION_PRICE)}</strong> each. Hover or tap the <Info className="inline h-3.5 w-3.5 text-[#96773F]" /> icon on any integration to see what&apos;s included.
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
          <span className="rounded-full bg-[#121316] px-3.5 py-1.5 text-xs font-bold text-[#D4B475] tabular-nums shadow-xs">
            {selectedIntegrations.length} selected •{' '}
            {formatINR(selectedIntegrations.length * INTEGRATION_PRICE)}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-xs sm:p-6">
        {/* Search + Category Filter Pills */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 20+ integrations (e.g. Payment, WhatsApp, CRM, Reviews, Chatbot)..."
              aria-label="Search integrations"
              className="w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#B8965A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B8965A]/20"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-[#121316] text-white'
                      : 'bg-[#F5F2EB] text-slate-700 hover:bg-[#EDE6D6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const checked = selectedIntegrations.includes(item.id);
            const infoOpen = openInfoId === item.id;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseLeave={() => {
                  if (openInfoId === item.id) setOpenInfoId(null);
                }}
              >
                <motion.div
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onToggleIntegration(item.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={checked}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onToggleIntegration(item.id);
                    }
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] ${
                    checked
                      ? 'border-[#B8965A] bg-[#F5F2EB] text-slate-900 ring-1 ring-[#B8965A]'
                      : 'border-[#E5DFD3] bg-white text-slate-700 hover:border-[#D4B475] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold">{item.name}</span>
                      <button
                        type="button"
                        aria-label={`Details about ${item.name}`}
                        aria-expanded={infoOpen}
                        onMouseEnter={() => setOpenInfoId(item.id)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenInfoId(infoOpen ? null : item.id);
                        }}
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition ${
                          infoOpen
                            ? 'bg-[#121316] text-[#D4B475]'
                            : 'bg-[#F5F2EB] text-[#96773F] hover:bg-[#121316] hover:text-white'
                        }`}
                      >
                        <Info className="h-3.5 w-3.5" />
                      </button>
                    </div>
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
                </motion.div>

                {/* Info Popover (Hover or Click) */}
                {infoOpen && (
                  <div
                    role="tooltip"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 left-0 top-full z-30 mt-1.5 rounded-xl border border-[#B8965A]/50 bg-[#121316] p-3.5 text-xs text-white shadow-xl"
                  >
                    <div className="font-bold text-[#D4B475]">{item.name}</div>
                    <div className="mt-2 space-y-1">
                      {item.does.map((pt) => (
                        <div key={pt} className="flex items-start gap-1.5 text-[11px] text-neutral-200">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 space-y-1 border-t border-neutral-800 pt-2">
                      {item.doesNot.map((pt) => (
                        <div key={pt} className="flex items-start gap-1.5 text-[11px] text-neutral-400">
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-500" />
                          <span>Not included: {pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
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

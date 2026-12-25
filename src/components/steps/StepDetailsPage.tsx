import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Minus,
  PackagePlus,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  PRODUCT_BATCH_PRICE,
  PRODUCT_TIERS,
  type WebsitePackage,
} from '../../data/pricingData';
import { formatINR } from '../../utils/calculator';

interface StepDetailsPageProps {
  selectedPackage: WebsitePackage;
  zeroProducts: boolean;
  onZeroProductsChange: (val: boolean) => void;
  extraProductBatches: number;
  onExtraProductBatchesChange: (batches: number) => void;
  extraRevisionRounds: number;
  onExtraRevisionRoundsChange: (rounds: number) => void;
  includeGst: boolean;
  onToggleGst: (val: boolean) => void;
  clientName: string;
  onClientNameChange: (val: string) => void;
  projectName: string;
  onProjectNameChange: (val: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export function StepDetailsPage({
  selectedPackage,
  zeroProducts,
  onZeroProductsChange,
  extraProductBatches,
  onExtraProductBatchesChange,
  extraRevisionRounds,
  onExtraRevisionRoundsChange,
  includeGst,
  onToggleGst,
  clientName,
  onClientNameChange,
  projectName,
  onProjectNameChange,
  onBack,
  onNext,
}: StepDetailsPageProps) {
  const maxProducts = 50 + extraProductBatches * 50;

  return (
    <section aria-labelledby="step4-heading" className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold tracking-wider text-[#5C4520] uppercase">
          Step 4 of 5
        </span>
        <h1 id="step4-heading" className="font-display mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Products, Revisions &amp; Tax Details
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Fine-tune your product catalogue size, extra design revision rounds, and GST option.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Product Listing */}
        <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Initial Product Listing
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                0–50 products are <strong className="text-[#96773F]">Included</strong> in all packages. Extra batches of 50 above 50 products cost{' '}
                <strong className="text-slate-800">{formatINR(PRODUCT_BATCH_PRICE)}</strong> each.
              </p>
            </div>
            <PackagePlus className="h-5 w-5 shrink-0 text-[#96773F]" />
          </div>

          {/* Zero Products Option */}
          <button
            type="button"
            onClick={() => onZeroProductsChange(true)}
            aria-pressed={zeroProducts}
            className={`mt-4 flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] ${
              zeroProducts
                ? 'border-[#B8965A] bg-[#F5F2EB] ring-1 ring-[#B8965A]'
                : 'border-[#E5DFD3] bg-white hover:border-[#D4B475] hover:bg-[#FAF8F4]'
            }`}
          >
            <div>
              <div className="text-xs font-bold text-slate-900">
                0 Products (Service / Informational Website)
              </div>
              <div className="text-[11px] text-slate-500">
                No product catalogue needed — standard business/agency pages only
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
              ₹0 • Included
            </span>
          </button>

          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            {PRODUCT_TIERS.map((tier) => {
              const active = !zeroProducts && extraProductBatches === tier.extraBatches;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onExtraProductBatchesChange(tier.extraBatches)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] ${
                    active
                      ? 'border-[#B8965A] bg-[#F5F2EB] ring-1 ring-[#B8965A]'
                      : 'border-[#E5DFD3] hover:border-[#D4B475] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-900">{tier.label}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-[#96773F] tabular-nums">
                    {tier.charge === 0 ? (
                      <span className="rounded bg-[#EDE6D6] px-1.5 py-0.5 text-[10px] font-bold text-[#5C4520] uppercase">
                        Included
                      </span>
                    ) : (
                      `+${formatINR(tier.charge)}`
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-4 py-3">
            <div>
              <div className="text-xs font-semibold text-slate-800">
                {zeroProducts ? '0 products selected' : `Limit: Up to ${maxProducts} products`}
              </div>
              <div className="text-[11px] text-slate-500">
                {zeroProducts
                  ? 'No extra product listing charges'
                  : `${extraProductBatches} extra ${extraProductBatches === 1 ? 'batch' : 'batches'} (50/batch)`}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onExtraProductBatchesChange(Math.max(0, extraProductBatches - 1))}
                disabled={zeroProducts || extraProductBatches === 0}
                aria-label="Decrease product batches"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center font-mono text-sm font-bold tabular-nums">
                {zeroProducts ? 0 : extraProductBatches}
              </span>
              <button
                type="button"
                onClick={() => onExtraProductBatchesChange(extraProductBatches + 1)}
                aria-label="Increase product batches"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-slate-700 hover:bg-slate-100"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#E5DFD3] bg-[#F5F2EB] p-3 text-xs text-[#5C4520]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#96773F]" />
            <span>
              <strong>Product Listing Policy:</strong> 0–50 products are included in your package.
              Additional products are billed at <strong>₹1,500 per extra batch of up to 50 products</strong>.
            </span>
          </div>
        </div>

        {/* Extra Revisions + GST + Client Details */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-xs sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Design Revisions &amp; Tax
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedPackage.name} includes{' '}
                  <strong className="text-slate-800">{selectedPackage.revisionsIncluded}</strong>{' '}
                  {selectedPackage.revisionsIncluded === 1 ? 'round' : 'rounds'}. Each extra round costs{' '}
                  <strong className="text-slate-800">
                    20% ({formatINR(selectedPackage.extraRevisionCost)})
                  </strong>.
                </p>
              </div>
              <SlidersHorizontal className="h-5 w-5 shrink-0 text-[#96773F]" />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-4 py-3">
              <div>
                <div className="text-xs font-semibold text-slate-800">
                  Extra revision rounds: {extraRevisionRounds}
                </div>
                <div className="text-[11px] text-slate-500">
                  Total: {selectedPackage.revisionsIncluded + extraRevisionRounds} rounds •{' '}
                  {formatINR(extraRevisionRounds * selectedPackage.extraRevisionCost)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onExtraRevisionRoundsChange(Math.max(0, extraRevisionRounds - 1))}
                  disabled={extraRevisionRounds === 0}
                  aria-label="Decrease extra revision rounds"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center font-mono text-sm font-bold tabular-nums">
                  {extraRevisionRounds}
                </span>
                <button
                  type="button"
                  onClick={() => onExtraRevisionRoundsChange(extraRevisionRounds + 1)}
                  aria-label="Increase extra revision rounds"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-slate-700 hover:bg-slate-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* GST Toggle */}
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#E5DFD3] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#96773F]" />
                <div>
                  <div className="text-xs font-semibold text-slate-800">Include 18% GST</div>
                  <div className="text-[11px] text-slate-500">
                    Applicable GST, if any, is additional
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={includeGst}
                onClick={() => onToggleGst(!includeGst)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] ${
                  includeGst ? 'bg-[#B8965A]' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                    includeGst ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Client & Project Info */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="client-name" className="block text-xs font-medium text-slate-700">
                Client / Company Name (Optional)
              </label>
              <input
                id="client-name"
                type="text"
                value={clientName}
                onChange={(e) => onClientNameChange(e.target.value)}
                placeholder="e.g. Acme Industrial Ltd."
                className="mt-1 w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#B8965A] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="project-name" className="block text-xs font-medium text-slate-700">
                Project Title (Optional)
              </label>
              <input
                id="project-name"
                type="text"
                value={projectName}
                onChange={(e) => onProjectNameChange(e.target.value)}
                placeholder="e.g. B2B Product Catalogue"
                className="mt-1 w-full rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#B8965A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex flex-col-reverse gap-3 border-t border-[#E5DFD3] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-[#FAF8F4] sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Integrations
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#121316] via-[#1C1D21] to-[#96773F] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-amber-900/15 hover:from-[#1C1D21] hover:to-[#B8965A] sm:w-auto"
        >
          View Final Quotation
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

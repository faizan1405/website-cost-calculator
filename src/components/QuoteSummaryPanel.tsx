import { useState } from 'react';
import { CalendarClock, Check, Copy, Printer, RotateCcw } from 'lucide-react';
import { type CalculatorState, type QuoteBreakdown, buildPlainTextQuote, formatINR } from '../utils/calculator';

interface QuoteSummaryPanelProps {
  state: CalculatorState;
  quote: QuoteBreakdown;
  onReset: () => void;
}

export function QuoteSummaryPanel({ state, quote, onReset }: QuoteSummaryPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = buildPlainTextQuote(state, quote);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <aside
      id="quote-summary"
      aria-label="Live Quotation Summary"
      className="rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5 lg:sticky lg:top-6"
    >
      {/* Header */}
      <div className="rounded-t-2xl bg-slate-900 px-5 py-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-teal-400 uppercase">
              Live Quotation
            </span>
            <h2 className="font-display text-lg font-bold">Cost &amp; Milestone Summary</h2>
          </div>
          <button
            type="button"
            onClick={onReset}
            title="Reset calculator"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="mt-3 flex items-baseline justify-between border-t border-slate-800 pt-3">
          <span className="text-xs text-slate-300">
            {state.includeGst ? 'Grand Total (incl. 18% GST)' : 'Estimated Total (excl. GST)'}
          </span>
          <span className="font-display text-3xl font-extrabold text-teal-400 tabular-nums">
            {formatINR(quote.grandTotal)}
          </span>
        </div>
      </div>

      {/* Itemized Breakdown */}
      <div className="space-y-4 p-5">
        <div className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-semibold text-slate-900">
                {quote.selectedPackage.name} Package
              </div>
              <div className="text-xs text-slate-500">{quote.selectedPackage.pagesLabel}</div>
            </div>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {formatINR(quote.basePackageCost)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-medium text-slate-800">{quote.selectedAdminPanel.name}</div>
              <div className="text-xs text-slate-500">Content &amp; product management</div>
            </div>
            <span className="font-mono font-medium text-slate-800 tabular-nums">
              {quote.adminPanelCost > 0 ? formatINR(quote.adminPanelCost) : '₹0'}
            </span>
          </div>

          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-medium text-slate-800">
                Integrations ({quote.selectedIntegrationItems.length})
              </div>
              <div className="text-xs text-slate-500">
                {quote.selectedIntegrationItems.length > 0
                  ? quote.selectedIntegrationItems.map((i) => i.name).join(', ')
                  : 'No third-party setups selected'}
              </div>
            </div>
            <span className="font-mono font-medium text-slate-800 tabular-nums">
              {quote.integrationsCost > 0 ? formatINR(quote.integrationsCost) : '₹0'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-medium text-slate-800">Product Listing</div>
              <div className="text-xs text-slate-500">{quote.productRangeLabel}</div>
            </div>
            <span className="font-mono font-medium text-slate-800 tabular-nums">
              {quote.productListingCost > 0 ? formatINR(quote.productListingCost) : 'Included'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-medium text-slate-800">Design Revisions</div>
              <div className="text-xs text-slate-500">
                {quote.selectedPackage.revisionsIncluded} included + {state.extraRevisionRounds} extra
              </div>
            </div>
            <span className="font-mono font-medium text-slate-800 tabular-nums">
              {quote.extraRevisionsCost > 0 ? formatINR(quote.extraRevisionsCost) : 'Included'}
            </span>
          </div>

          <div className="border-t border-slate-100 pt-2.5">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Subtotal</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {formatINR(quote.subtotal)}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-slate-600">
              <span>GST ({state.includeGst ? `${state.gstRatePercent}%` : 'Excluded'})</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {state.includeGst ? formatINR(quote.gstAmount) : 'Additional'}
              </span>
            </div>
          </div>
        </div>

        {/* Delivery Badge */}
        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <CalendarClock className="h-4 w-4 text-teal-600" />
            Estimated Delivery
          </span>
          <span className="font-bold text-slate-900">{quote.selectedPackage.deliveryDays}</span>
        </div>

        {/* Payment Schedule 30 / 30 / 30 / 10 */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold tracking-wide text-slate-900 uppercase">
              Payment Schedule (30 / 30 / 30 / 10)
            </h3>
            <span className="text-[11px] text-slate-500">Applies to add-ons</span>
          </div>

          <div className="mt-2.5 space-y-2">
            {quote.milestones.map((m) => (
              <div key={m.id} className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`inline-flex w-10 shrink-0 justify-center rounded px-1.5 py-0.5 font-mono text-[11px] font-bold text-white ${m.colorClass}`}
                  >
                    {m.percent}%
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-slate-800">{m.title}</div>
                    <div className="truncate text-[11px] text-slate-500">{m.timing}</div>
                  </div>
                </div>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {formatINR(m.amount)}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-2.5 border-t border-slate-200 pt-2 text-[11px] leading-relaxed text-slate-500">
            90% of the total agreed quotation must be paid before the website goes live. Remaining
            10% is due within 3 working days after launch.
          </p>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-teal-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Quote
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <Printer className="h-4 w-4" />
            Print / PDF
          </button>
        </div>
      </div>
    </aside>
  );
}

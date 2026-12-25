import { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  type CalculatorState,
  type QuoteBreakdown,
  buildPlainTextQuote,
  buildWhatsAppQuoteUrl,
  formatINR,
} from '../../utils/calculator';

interface StepFinalQuotePageProps {
  state: CalculatorState;
  quote: QuoteBreakdown;
  onBack: () => void;
  onJumpToStep: (step: number) => void;
  onReset: () => void;
}

export function StepFinalQuotePage({
  state,
  quote,
  onBack,
  onJumpToStep,
  onReset,
}: StepFinalQuotePageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = buildPlainTextQuote(state, quote);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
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
    <section aria-labelledby="step5-heading" className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold tracking-wider text-[#5C4520] uppercase">
            Step 5 of 5 — Ready to Share
          </span>
          <h1 id="step5-heading" className="font-display mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Your Custom Website Quotation
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Review the itemized cost breakdown and 30/30/30/10 payment schedule, then copy or export as PDF.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 shadow-xs hover:bg-[#FAF8F4]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#96773F]" />
                Copied Quote!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Quote
              </>
            )}
          </button>

          <a
            href={buildWhatsAppQuoteUrl(state, quote)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            Send to WhatsApp
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#121316] via-[#1C1D21] to-[#96773F] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-amber-900/15 hover:from-[#1C1D21] hover:to-[#B8965A]"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Main Summary Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Itemized Breakdown */}
        <div className="rounded-2xl border border-[#E5DFD3] bg-white shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl bg-gradient-to-r from-neutral-950 via-neutral-900 to-stone-900 px-6 py-5 text-white">
            <div>
              <div className="text-[11px] font-bold tracking-wider text-[#B8965A] uppercase">
                {state.includeGst ? 'Grand Total (incl. 18% GST)' : 'Estimated Total (excl. GST)'}
              </div>
              <div className="font-display mt-1 text-4xl font-extrabold text-white tabular-nums">
                {formatINR(quote.grandTotal)}
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#B8965A]/30 bg-[#F5F2EB]0/15 px-4 py-2.5 text-xs font-bold text-[#D4B475]">
              <CalendarClock className="h-4 w-4 text-[#B8965A]" />
              <span>Estimated Timeline: {quote.selectedPackage.deliveryDays}</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 p-6 text-sm">
            <div className="flex items-center justify-between gap-3 pb-3.5">
              <div>
                <div className="font-bold text-slate-900">
                  {quote.selectedPackage.name} Website Package
                </div>
                <div className="text-xs text-slate-500">
                  {quote.selectedPackage.pagesLabel} • {quote.selectedPackage.seoLevel}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToStep(1)}
                  title="Change package"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#96773F]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {formatINR(quote.basePackageCost)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 py-3.5">
              <div>
                <div className="font-semibold text-slate-800">{quote.selectedAdminPanel.name}</div>
                <div className="text-xs text-slate-500">Content &amp; product management</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToStep(2)}
                  title="Change admin panel"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#96773F]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {quote.adminPanelCost > 0 ? formatINR(quote.adminPanelCost) : '₹0'}
                </span>
              </div>
            </div>

            <div className="flex items-start justify-between gap-3 py-3.5">
              <div>
                <div className="font-semibold text-slate-800">
                  Integrations ({quote.selectedIntegrationItems.length})
                </div>
                <div className="text-xs text-slate-500">
                  {quote.selectedIntegrationItems.length > 0
                    ? quote.selectedIntegrationItems.map((i) => i.name).join(', ')
                    : 'No third-party integrations selected'}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToStep(3)}
                  title="Change integrations"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#96773F]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {quote.integrationsCost > 0 ? formatINR(quote.integrationsCost) : '₹0'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 py-3.5">
              <div>
                <div className="font-semibold text-slate-800">Product Listing</div>
                <div className="text-xs text-slate-500">{quote.productRangeLabel}</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToStep(4)}
                  title="Change product limit"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#96773F]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {quote.productListingCost > 0 ? formatINR(quote.productListingCost) : 'Included'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 py-3.5">
              <div>
                <div className="font-semibold text-slate-800">Design Revisions</div>
                <div className="text-xs text-slate-500">
                  {quote.selectedPackage.revisionsIncluded} included + {state.extraRevisionRounds} extra
                </div>
              </div>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {quote.extraRevisionsCost > 0 ? formatINR(quote.extraRevisionsCost) : 'Included'}
              </span>
            </div>

            <div className="space-y-1.5 pt-4 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatINR(quote.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>GST ({state.includeGst ? `${state.gstRatePercent}%` : 'Excluded'})</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {state.includeGst ? formatINR(quote.gstAmount) : 'Additional'}
                </span>
              </div>
            </div>

            {/* Balanced Included Deliverables & Complimentary FREE Perks */}
            <div className="pt-4">
              <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4]/80 p-3.5">
                <div className="text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                  Package Deliverables &amp; Complimentary Perks
                </div>
                <div className="mt-2.5 space-y-2 text-xs">
                  {[
                    {
                      label: '6 Months Post-Launch Technical Support',
                      badge: 'FREE' as const,
                    },
                    {
                      label: 'PageSpeed Optimization (90+ Desktop / 80+ Mobile)',
                      badge: 'FREE' as const,
                    },
                    {
                      label: `${quote.selectedPackage.seoLevel} Setup`,
                      badge: 'Included' as const,
                    },
                    {
                      label: `${quote.selectedPackage.revisionsIncluded} Design Revision Round(s)`,
                      badge: 'Included' as const,
                    },
                    {
                      label: state.zeroProducts
                        ? 'Service / Informational Showcase Layout (0 Products)'
                        : 'Up to 50 Initial Product Listings',
                      badge: 'Included' as const,
                    },
                  ].map((perk) => (
                    <div key={perk.label} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#96773F]" />
                        <span>{perk.label}</span>
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
                          perk.badge === 'FREE'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {perk.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Payment Schedule */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Payment Schedule (30 / 30 / 30 / 10)
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Clear 4-stage milestones from design kickoff to launch. Applies to agreed add-ons as well.
            </p>

            <div className="mt-4 space-y-3">
              {quote.milestones.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-[#FAF8F4]/80 px-3.5 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex w-11 shrink-0 justify-center rounded-lg px-2 py-1 font-mono text-xs font-bold text-white ${m.colorClass}`}
                    >
                      {m.percent}%
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900">{m.title}</div>
                      <div className="text-[11px] leading-snug text-slate-500">{m.timing}</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-slate-900 tabular-nums">
                    {formatINR(m.amount)}
                  </span>
                </div>
              ))}
            </div>

            {/* Project Delivery Timeline Breakdown */}
            <div className="mt-5 border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Delivery Timeline ({quote.selectedPackage.deliveryDays})
                </h3>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#B8965A]/40 bg-[#121316] px-2.5 py-1 font-mono text-xs font-bold text-[#D4B475]">
                  <CalendarClock className="h-3.5 w-3.5 text-[#B8965A]" />
                  {quote.selectedPackage.deliveryDays}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Starts after advance payment and receipt of complete requirements, content, and
                assets.
              </p>

              <div className="mt-3 space-y-2.5">
                {quote.selectedPackage.timelineBreakdown.map((stage) => (
                  <div
                    key={stage.id}
                    className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-3.5 py-2.5 sm:flex-nowrap"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex min-w-[82px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold ${stage.colorClass}`}
                      >
                        {stage.phase}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#121316]">{stage.title}</div>
                        <div className="text-[11px] leading-snug text-slate-500">
                          {stage.description}
                        </div>
                      </div>
                    </div>
                    <span className="ml-auto shrink-0 whitespace-nowrap font-mono text-xs font-bold text-[#96773F]">
                      {stage.daysLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#E5DFD3] bg-[#F5F2EB] p-3.5 text-xs leading-relaxed text-[#121316]">
              <strong>90%</strong> of the total agreed quotation must be paid before the website goes
              live. The remaining <strong>10%</strong> is due within 3 working days after launch.
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#FAF8F4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Edit Details
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Start New Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

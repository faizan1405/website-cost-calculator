import { GENERAL_TERMS } from '../data/pricingData';
import { type CalculatorState, type QuoteBreakdown, formatINR } from '../utils/calculator';

interface PrintableQuoteProps {
  state: CalculatorState;
  quote: QuoteBreakdown;
}

export function PrintableQuote({ state, quote }: PrintableQuoteProps) {
  const issueDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const validUntilDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString(
    'en-IN',
    {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }
  );

  return (
    <div className="hidden print-only bg-white p-0 text-[#121316]">
      {/* Top Dark Obsidian Banner matching official ScaleFlow Quotation PDFs */}
      <div className="bg-[#121316] px-8 py-6 text-white">
        <div className="flex items-start justify-between gap-6">
          <div className="rounded bg-[#FAF8F4] p-1.5 shadow-sm">
            <img
              src="/scaleflow-logo.jpg"
              alt="ScaleFlow — Strategic Growth Partner"
              className="h-16 w-16 object-contain"
            />
          </div>
          <div className="text-right text-[11px] leading-relaxed text-neutral-300">
            <div>Innov8 Coworking Space, 1 Regal Building,</div>
            <div>Connaught Circle, Hanuman Road Area,</div>
            <div>Connaught Place, New Delhi, Delhi</div>
            <div className="font-semibold text-white">www.joinscaleflow.in</div>
          </div>
        </div>

        <div className="mt-6">
          <div className="text-[11px] font-bold tracking-[0.22em] text-[#B8965A] uppercase">
            Project Quotation
          </div>
          <h1 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-white">
            {quote.selectedPackage.name} {quote.selectedPackage.subtitle}
          </h1>
          <div className="mt-1 text-sm font-semibold tracking-wide text-neutral-300 uppercase">
            {state.clientName.trim() || 'Prepared Client Quotation'}
            {state.projectName.trim() ? ` · ${state.projectName.trim()}` : ''}
          </div>
        </div>

        {/* 3-Column Metrics Strip */}
        <div className="mt-6 grid grid-cols-3 border-t border-neutral-800 pt-4">
          <div className="pr-4">
            <div className="text-xl font-extrabold text-white">
              {quote.selectedPackage.deliveryDays}
            </div>
            <div className="mt-0.5 text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
              Delivery
            </div>
          </div>
          <div className="border-l border-neutral-800 px-4">
            <div className="text-xl font-extrabold text-white">6 Months</div>
            <div className="mt-0.5 text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
              Technical Support
            </div>
          </div>
          <div className="border-l border-neutral-800 pl-4">
            <div className="text-xl font-extrabold text-white">
              {quote.selectedPackage.name}
            </div>
            <div className="mt-0.5 text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
              Website Tier
            </div>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="space-y-6 px-8 py-6">
        {/* Metadata Grid */}
        <div className="grid grid-cols-3 border border-[#E5DFD3] bg-[#FAF8F4] text-xs">
          <div className="border-b border-r border-[#E5DFD3] p-3">
            <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
              Prepared For
            </div>
            <div className="mt-1 font-bold text-[#121316]">
              {state.clientName.trim() || 'Valued Client'}
            </div>
          </div>
          <div className="border-b border-r border-[#E5DFD3] p-3">
            <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
              Project
            </div>
            <div className="mt-1 font-bold text-[#121316]">
              {state.projectName.trim() || `${quote.selectedPackage.name} Website`}
            </div>
          </div>
          <div className="border-b border-[#E5DFD3] p-3">
            <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
              Date
            </div>
            <div className="mt-1 font-bold text-[#121316]">{issueDate}</div>
          </div>
          <div className="border-r border-[#E5DFD3] p-3">
            <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
              Valid Until
            </div>
            <div className="mt-1 font-bold text-[#121316]">{validUntilDate}</div>
          </div>
          <div className="col-span-2 p-3">
            <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
              Contact
            </div>
            <div className="mt-1 font-bold text-[#121316]">
              +91 98737 21207 · contact@joinscaleflow.in
            </div>
          </div>
        </div>

        {/* Project Investment Table */}
        <div className="print-break-inside-avoid">
          <h2 className="font-display text-base font-extrabold text-[#121316]">
            Project Investment
          </h2>
          <table className="mt-2 w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#121316] text-white">
                <th className="px-3.5 py-2.5 text-[10px] font-bold tracking-widest uppercase">
                  Service / Deliverable
                </th>
                <th className="px-3.5 py-2.5 text-[10px] font-bold tracking-widest uppercase">
                  Scope Details
                </th>
                <th className="px-3.5 py-2.5 text-right text-[10px] font-bold tracking-widest uppercase">
                  Investment
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DFD3]">
              <tr className="bg-[#F5F2EB]">
                <td className="px-3.5 py-2.5 font-semibold">
                  {quote.selectedPackage.name} Website Package
                </td>
                <td className="px-3.5 py-2.5 text-neutral-600">
                  {quote.selectedPackage.pagesLabel}, {quote.selectedPackage.seoLevel}
                </td>
                <td className="px-3.5 py-2.5 text-right font-mono font-bold tabular-nums">
                  {formatINR(quote.basePackageCost)}
                </td>
              </tr>
              <tr className="bg-white">
                <td className="px-3.5 py-2.5 font-semibold">{quote.selectedAdminPanel.name}</td>
                <td className="px-3.5 py-2.5 text-neutral-600">
                  {quote.selectedAdminPanel.features.join(', ')}
                </td>
                <td className="px-3.5 py-2.5 text-right font-mono tabular-nums">
                  {formatINR(quote.adminPanelCost)}
                </td>
              </tr>
              <tr className="bg-[#F5F2EB]">
                <td className="px-3.5 py-2.5 font-semibold">
                  Integrations ({quote.selectedIntegrationItems.length})
                </td>
                <td className="px-3.5 py-2.5 text-neutral-600">
                  {quote.selectedIntegrationItems.length > 0
                    ? quote.selectedIntegrationItems.map((i) => i.name).join(', ')
                    : 'None selected'}
                </td>
                <td className="px-3.5 py-2.5 text-right font-mono tabular-nums">
                  {formatINR(quote.integrationsCost)}
                </td>
              </tr>
              <tr className="bg-white">
                <td className="px-3.5 py-2.5 font-semibold">Product Listing</td>
                <td className="px-3.5 py-2.5 text-neutral-600">{quote.productRangeLabel}</td>
                <td className="px-3.5 py-2.5 text-right font-mono tabular-nums">
                  {quote.productListingCost > 0 ? formatINR(quote.productListingCost) : 'Included'}
                </td>
              </tr>
              <tr className="bg-[#F5F2EB]">
                <td className="px-3.5 py-2.5 font-semibold">Design Revision Rounds</td>
                <td className="px-3.5 py-2.5 text-neutral-600">
                  {quote.selectedPackage.revisionsIncluded} included + {state.extraRevisionRounds}{' '}
                  extra round(s)
                </td>
                <td className="px-3.5 py-2.5 text-right font-mono tabular-nums">
                  {quote.extraRevisionsCost > 0 ? formatINR(quote.extraRevisionsCost) : 'Included'}
                </td>
              </tr>
              <tr className="bg-white">
                <td className="px-3.5 py-2.5 font-semibold">
                  6 Months Technical Support &amp; PageSpeed (90+/80+)
                </td>
                <td className="px-3.5 py-2.5 text-neutral-600">Code bug fixes &amp; speed tuning</td>
                <td className="px-3.5 py-2.5 text-right font-bold text-emerald-700">FREE</td>
              </tr>
              <tr className="bg-[#F5F2EB]">
                <td colSpan={2} className="px-3.5 py-2 font-semibold">
                  Subtotal
                </td>
                <td className="px-3.5 py-2 text-right font-mono font-bold tabular-nums">
                  {formatINR(quote.subtotal)}
                </td>
              </tr>
              <tr className="bg-white">
                <td colSpan={2} className="px-3.5 py-2 text-neutral-600">
                  GST ({state.includeGst ? `${state.gstRatePercent}%` : 'Excluded — applicable extra'})
                </td>
                <td className="px-3.5 py-2 text-right font-mono tabular-nums">
                  {state.includeGst ? formatINR(quote.gstAmount) : '—'}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Total Project Investment Banner */}
          <div className="mt-2 flex items-center justify-between border-b-2 border-[#B8965A] bg-[#121316] px-5 py-3.5 text-white">
            <div>
              <div className="text-sm font-bold">Total Project Investment</div>
              <div className="text-[11px] text-neutral-400">
                {state.includeGst ? 'Including 18% GST' : 'Excluding applicable GST'}
              </div>
            </div>
            <div className="font-display text-2xl font-extrabold text-white tabular-nums">
              {formatINR(quote.grandTotal)}
            </div>
          </div>
        </div>

        {/* Payment Plan (30 / 30 / 30 / 10) */}
        <div className="print-break-inside-avoid">
          <h2 className="font-display text-base font-extrabold text-[#121316]">
            Payment Plan (30 / 30 / 30 / 10)
          </h2>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {quote.milestones.map((m) => (
              <div key={m.id} className="border border-[#E5DFD3] bg-[#FAF8F4] p-2.5 text-xs">
                <div className="border-t-2 border-t-[#B8965A] pt-1.5 font-bold text-[#121316]">
                  {m.percent}% · {m.title}
                </div>
                <div className="mt-0.5 text-[10px] text-neutral-600">{m.timing}</div>
                <div className="mt-1.5 font-mono text-sm font-extrabold tabular-nums">
                  {formatINR(m.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Timeline Breakdown */}
        <div className="print-break-inside-avoid">
          <h2 className="font-display text-base font-extrabold text-[#121316]">
            Timeline &amp; Delivery Milestones ({quote.selectedPackage.deliveryDays})
          </h2>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {quote.selectedPackage.timelineBreakdown.map((stage) => (
              <div key={stage.id} className="border border-[#E5DFD3] bg-[#F5F2EB] p-2.5 text-xs">
                <div className="font-bold text-[#121316]">
                  {stage.phase} · {stage.title}
                </div>
                <div className="mt-0.5 text-[10px] text-neutral-600">{stage.description}</div>
                <div className="mt-1.5 font-mono text-[11px] font-bold text-[#96773F]">
                  {stage.daysLabel}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Terms */}
        <div className="print-break-inside-avoid">
          <h2 className="font-display text-sm font-extrabold text-[#121316]">
            Commercial Terms &amp; Conditions
          </h2>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[10px] leading-relaxed text-neutral-600">
            {GENERAL_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>

        {/* Official Scale Flow Footer */}
        <div className="print-break-inside-avoid border-t-2 border-[#B8965A] pt-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/scaleflow-logo.jpg"
                alt="ScaleFlow"
                className="h-11 w-11 border border-[#E5DFD3] object-contain"
              />
              <div className="text-[10px] leading-relaxed text-neutral-600">
                <div className="font-bold text-[#121316]">
                  Scale Flow · Strategic Growth Partner
                </div>
                <div>
                  Innov8 Coworking Space, 1 Regal Building, Connaught Circle, New Delhi
                </div>
                <div>+91 98737 21207 · contact@joinscaleflow.in · www.joinscaleflow.in</div>
              </div>
            </div>
            <div className="text-right text-[10px] font-semibold text-neutral-500">
              www.joinscaleflow.in
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

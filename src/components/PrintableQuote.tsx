import { GENERAL_TERMS } from '../data/pricingData';
import { type CalculatorState, type QuoteBreakdown, formatINR } from '../utils/calculator';

interface PrintableQuoteProps {
  state: CalculatorState;
  quote: QuoteBreakdown;
}

export function PrintableQuote({ state, quote }: PrintableQuoteProps) {
  const issueDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="hidden print-only p-6 text-slate-900">
      <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
        <div className="flex items-center gap-3">
          <img
            src="/scaleflow-logo.jpg"
            alt="ScaleFlow"
            className="h-14 w-14 rounded-lg border border-slate-200 object-contain"
          />
          <div>
            <div className="text-xs font-bold tracking-widest text-teal-700 uppercase">
              ScaleFlow — B2B Website Services
            </div>
            <h1 className="font-display mt-0.5 text-2xl font-extrabold">Project Cost Quotation</h1>
            <p className="mt-0.5 text-xs text-slate-600">
              Valid for 3 months from date of issue ({issueDate})
            </p>
          </div>
        </div>
        <div className="text-right text-xs">
          {state.clientName.trim() && (
            <div>
              <span className="font-semibold">Client:</span> {state.clientName.trim()}
            </div>
          )}
          {state.projectName.trim() && (
            <div className="mt-0.5">
              <span className="font-semibold">Project:</span> {state.projectName.trim()}
            </div>
          )}
          <div className="mt-0.5">
            <span className="font-semibold">Estimated Delivery:</span>{' '}
            {quote.selectedPackage.deliveryDays}
          </div>
        </div>
      </div>

      {/* Cost Table */}
      <div className="mt-5">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="px-3 py-2 font-semibold">Line Item</th>
              <th className="px-3 py-2 font-semibold">Scope Details</th>
              <th className="px-3 py-2 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-3 py-2.5 font-semibold">
                {quote.selectedPackage.name} Website Package
              </td>
              <td className="px-3 py-2.5 text-slate-600">
                {quote.selectedPackage.pagesLabel}, {quote.selectedPackage.seoLevel}, 6 months
                technical support
              </td>
              <td className="px-3 py-2.5 text-right font-mono font-semibold tabular-nums">
                {formatINR(quote.basePackageCost)}
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2.5 font-semibold">{quote.selectedAdminPanel.name}</td>
              <td className="px-3 py-2.5 text-slate-600">
                {quote.selectedAdminPanel.features.join(', ')}
              </td>
              <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                {formatINR(quote.adminPanelCost)}
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2.5 font-semibold">
                Integrations ({quote.selectedIntegrationItems.length})
              </td>
              <td className="px-3 py-2.5 text-slate-600">
                {quote.selectedIntegrationItems.length > 0
                  ? quote.selectedIntegrationItems.map((i) => i.name).join(', ')
                  : 'None selected'}
              </td>
              <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                {formatINR(quote.integrationsCost)}
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2.5 font-semibold">Product Listing</td>
              <td className="px-3 py-2.5 text-slate-600">{quote.productRangeLabel}</td>
              <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                {quote.productListingCost > 0 ? formatINR(quote.productListingCost) : 'Included'}
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2.5 font-semibold">Design Revision Rounds</td>
              <td className="px-3 py-2.5 text-slate-600">
                {quote.selectedPackage.revisionsIncluded} included + {state.extraRevisionRounds}{' '}
                extra round(s)
              </td>
              <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                {quote.extraRevisionsCost > 0 ? formatINR(quote.extraRevisionsCost) : 'Included'}
              </td>
            </tr>
          </tbody>
          <tfoot className="border-t-2 border-slate-900">
            <tr>
              <td colSpan={2} className="px-3 py-2 text-right font-semibold">
                Subtotal
              </td>
              <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums">
                {formatINR(quote.subtotal)}
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="px-3 py-1.5 text-right text-slate-600">
                GST ({state.includeGst ? `${state.gstRatePercent}%` : 'Excluded — applicable extra'})
              </td>
              <td className="px-3 py-1.5 text-right font-mono tabular-nums">
                {state.includeGst ? formatINR(quote.gstAmount) : '—'}
              </td>
            </tr>
            <tr className="bg-slate-100">
              <td colSpan={2} className="px-3 py-2.5 text-right text-sm font-bold">
                Grand Total
              </td>
              <td className="px-3 py-2.5 text-right font-mono text-sm font-extrabold tabular-nums">
                {formatINR(quote.grandTotal)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Payment Milestones */}
      <div className="mt-5 print-break-inside-avoid">
        <h2 className="text-xs font-bold tracking-wider uppercase">
          Payment Schedule (30 / 30 / 30 / 10)
        </h2>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {quote.milestones.map((m) => (
            <div key={m.id} className="rounded border border-slate-300 p-2.5 text-xs">
              <div className="font-bold">
                {m.percent}% — {m.title}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600">{m.timing}</div>
              <div className="mt-1 font-mono font-bold tabular-nums">{formatINR(m.amount)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Timeline Breakdown */}
      <div className="mt-5 print-break-inside-avoid">
        <h2 className="text-xs font-bold tracking-wider uppercase">
          Delivery Timeline ({quote.selectedPackage.deliveryDays})
        </h2>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {quote.selectedPackage.timelineBreakdown.map((stage) => (
            <div key={stage.id} className="rounded border border-slate-300 p-2.5 text-xs">
              <div className="font-bold">
                {stage.phase} — {stage.title}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600">{stage.description}</div>
              <div className="mt-1 font-mono font-bold">{stage.daysLabel}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Terms */}
      <div className="mt-5 print-break-inside-avoid">
        <h2 className="text-xs font-bold tracking-wider uppercase">Key Terms &amp; Conditions</h2>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] text-slate-600">
          {GENERAL_TERMS.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

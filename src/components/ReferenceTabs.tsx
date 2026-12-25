import { useState } from 'react';
import { CheckCircle2, FileText, Gauge, Shield, XCircle } from 'lucide-react';
import {
  CANCELLATION_POLICY,
  GENERAL_TERMS,
  OWNERSHIP_HANDOVER_POINTS,
  PACKAGE_COMPARISON_ROWS,
  type PackageId,
  SUPPORT_INCLUDED,
  SUPPORT_NOT_INCLUDED,
  TECHNICAL_SEO_ROWS,
  WEBSITE_PACKAGES,
} from '../data/pricingData';

interface ReferenceTabsProps {
  selectedPackageId: PackageId;
}

type TabKey = 'comparison' | 'seo' | 'terms';

export function ReferenceTabs({ selectedPackageId }: ReferenceTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('comparison');

  const tabs: Array<{ key: TabKey; label: string; icon: typeof FileText }> = [
    { key: 'comparison', label: 'Package Comparison', icon: FileText },
    { key: 'seo', label: 'Design, SEO & PageSpeed', icon: Gauge },
    { key: 'terms', label: 'Support, Handover & Terms', icon: Shield },
  ];

  return (
    <section
      id="scope-reference"
      aria-labelledby="reference-heading"
      className="no-print scroll-mt-24 rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DFD3] pb-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#96773F] uppercase">
            Complete Scope &amp; Policy Reference
          </span>
          <h2 id="reference-heading" className="font-display text-xl font-bold text-slate-900">
            Package Matrix, SEO Deliverables &amp; Terms
          </h2>
        </div>

        <div role="tablist" aria-label="Scope reference sections" className="grid w-full grid-cols-1 gap-2 sm:flex sm:w-auto sm:flex-wrap">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] sm:justify-start ${
                  active
                    ? 'bg-[#121316] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Package Comparison */}
      {activeTab === 'comparison' && (
        <div className="mt-5 space-y-4">
          {/* Mobile Card View (< md) — Zero horizontal scroll */}
          <div className="space-y-2.5 md:hidden">
            {PACKAGE_COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4]/60 p-3.5 text-xs"
              >
                <div className="font-bold text-slate-900">{row.feature}</div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div
                    className={`rounded-lg p-2 ${
                      selectedPackageId === 'basic'
                        ? 'border border-[#D4B475] bg-[#F5F2EB] text-[#121316]'
                        : 'bg-white text-slate-700'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase text-slate-500">Basic</div>
                    <div className="mt-0.5 font-semibold">{row.basic}</div>
                  </div>
                  <div
                    className={`rounded-lg p-2 ${
                      selectedPackageId === 'medium'
                        ? 'border border-[#D4B475] bg-[#F5F2EB] text-[#121316]'
                        : 'bg-white text-slate-700'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase text-slate-500">Medium</div>
                    <div className="mt-0.5 font-semibold">{row.medium}</div>
                  </div>
                  <div
                    className={`rounded-lg p-2 ${
                      selectedPackageId === 'advanced'
                        ? 'border border-[#D4B475] bg-[#F5F2EB] text-[#121316]'
                        : 'bg-white text-slate-700'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase text-slate-500">Advanced</div>
                    <div className="mt-0.5 font-semibold">{row.advanced}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop Table View (md+) */}
          <div className="hidden overflow-x-auto rounded-xl border border-[#E5DFD3] md:block">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#121316] text-white">
                  <th className="px-4 py-3 font-semibold">Feature</th>
                  <th
                    className={`px-4 py-3 font-semibold ${
                      selectedPackageId === 'basic' ? 'bg-[#96773F]' : ''
                    }`}
                  >
                    Basic (₹12,000)
                  </th>
                  <th
                    className={`px-4 py-3 font-semibold ${
                      selectedPackageId === 'medium' ? 'bg-[#96773F]' : ''
                    }`}
                  >
                    Medium (₹22,000)
                  </th>
                  <th
                    className={`px-4 py-3 font-semibold ${
                      selectedPackageId === 'advanced' ? 'bg-[#96773F]' : ''
                    }`}
                  >
                    Advanced (₹30,000)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PACKAGE_COMPARISON_ROWS.map((row, idx) => (
                  <tr key={row.feature} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F4]/60'}>
                    <td className="px-4 py-2.5 font-medium text-slate-800">{row.feature}</td>
                    <td
                      className={`px-4 py-2.5 ${
                        selectedPackageId === 'basic'
                          ? 'bg-[#F5F2EB] font-semibold text-slate-900'
                          : 'text-slate-600'
                      }`}
                    >
                      {row.basic}
                    </td>
                    <td
                      className={`px-4 py-2.5 ${
                        selectedPackageId === 'medium'
                          ? 'bg-[#F5F2EB] font-semibold text-slate-900'
                          : 'text-slate-600'
                      }`}
                    >
                      {row.medium}
                    </td>
                    <td
                      className={`px-4 py-2.5 ${
                        selectedPackageId === 'advanced'
                          ? 'bg-[#F5F2EB] font-semibold text-slate-900'
                          : 'text-slate-600'
                      }`}
                    >
                      {row.advanced}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-[#E5DFD3] bg-[#F5F2EB] px-4 py-3 text-xs text-[#121316]">
            Page limits apply to main website pages. Product listing is separately defined; page
            limits do not include each generated product detail page.
          </div>
        </div>
      )}

      {/* Tab 2: Design, SEO & PageSpeed */}
      {activeTab === 'seo' && (
        <div className="mt-5 space-y-6">
          {/* Design Scope */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">Design Scope</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {WEBSITE_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4]/70 p-4 text-xs"
                >
                  <div className="font-bold text-slate-900">{pkg.name}</div>
                  <p className="mt-1 leading-relaxed text-slate-600">{pkg.designSummary}</p>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-slate-500">
              3D effects on additional pages or expanded 3D scope are not included and require a
              separate quote.
            </p>
          </div>

          {/* Technical SEO Table */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Technical SEO Comparison
            </h3>
            {/* Mobile Card View (< md) */}
            <div className="mt-3 space-y-2 md:hidden">
              {TECHNICAL_SEO_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4]/60 p-3 text-xs"
                >
                  <div className="font-bold text-slate-900">{row.feature}</div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-white p-2">
                      <div className="text-[10px] font-bold uppercase text-slate-500">Basic</div>
                      <div
                        className={`mt-0.5 font-semibold ${
                          row.basic === 'Included' ? 'text-[#96773F]' : 'text-slate-400'
                        }`}
                      >
                        {row.basic}
                      </div>
                    </div>
                    <div className="rounded-lg bg-white p-2">
                      <div className="text-[10px] font-bold uppercase text-slate-500">
                        Medium / Advanced
                      </div>
                      <div className="mt-0.5 font-semibold text-[#96773F]">{row.mediumAdvanced}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet & Desktop Table (md+) */}
            <div className="mt-3 hidden overflow-x-auto rounded-xl border border-[#E5DFD3] md:block">
              <table className="w-full min-w-[480px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#121316] text-white">
                    <th className="px-4 py-3 font-semibold">Feature</th>
                    <th className="px-4 py-3 font-semibold">Basic</th>
                    <th className="px-4 py-3 font-semibold">Medium / Advanced</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TECHNICAL_SEO_ROWS.map((row, idx) => (
                    <tr key={row.feature} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F4]/60'}>
                      <td className="px-4 py-2.5 font-medium text-slate-800">{row.feature}</td>
                      <td
                        className={`px-4 py-2.5 ${
                          row.basic === 'Included'
                            ? 'font-medium text-[#96773F]'
                            : 'text-slate-400'
                        }`}
                      >
                        {row.basic}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-[#96773F]">
                        {row.mediumAdvanced}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-xs text-slate-500">
              Third-party setup, including Google Search Console, Analytics and Tag Manager, is not
              included in SEO. Monthly SEO, backlinks, blog writing and ranking guarantees are
              excluded.
            </p>
          </div>

          {/* Google PageSpeed Insights */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Google PageSpeed Insights Targets
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-[#E5DFD3] bg-[#F5F2EB] p-4">
                <div>
                  <div className="text-xs font-bold tracking-wider text-[#5C4520] uppercase">
                    Desktop
                  </div>
                  <div className="mt-1 font-display text-3xl font-extrabold text-[#96773F] tabular-nums">
                    90+
                  </div>
                </div>
                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#5C4520] shadow-xs">
                  Target score
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#E5DFD3] bg-[#F5F2EB] p-4">
                <div>
                  <div className="text-xs font-bold tracking-wider text-[#7A5E2E] uppercase">
                    Mobile
                  </div>
                  <div className="mt-1 font-display text-3xl font-extrabold text-[#96773F] tabular-nums">
                    80+
                  </div>
                </div>
                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#7A5E2E] shadow-xs">
                  Target score
                </span>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-slate-500">
              Includes image compression, responsive images, lazy loading, font and asset
              optimization, CSS / JS optimization, removal of unnecessary code and 3D asset
              optimization where applicable.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Support, Handover & Terms */}
      {activeTab === 'terms' && (
        <div className="mt-5 space-y-6">
          {/* 6 months support */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              6 Months of Technical Support
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#E5DFD3] bg-[#F5F2EB] p-4">
                <div className="text-xs font-bold tracking-wider text-[#5C4520] uppercase">
                  Included
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                  {SUPPORT_INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#96773F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-4">
                <div className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                  Not Included
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                  {SUPPORT_NOT_INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Cancellation Policy */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Project Cancellation Policy
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-[#E5DFD3]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#121316] text-white">
                    <th className="px-4 py-2.5 font-semibold">When cancelled</th>
                    <th className="px-4 py-2.5 font-semibold">Payment policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CANCELLATION_POLICY.map((item, idx) => (
                    <tr key={item.stage} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F4]/60'}>
                      <td className="px-4 py-2.5 font-medium text-slate-900">{item.stage}</td>
                      <td className="px-4 py-2.5 text-slate-600">{item.policy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ownership & Terms */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Website Ownership &amp; Handover
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                {OWNERSHIP_HANDOVER_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8965A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                General Terms &amp; Conditions
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                {GENERAL_TERMS.map((term) => (
                  <li key={term} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FAF8F4]0" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

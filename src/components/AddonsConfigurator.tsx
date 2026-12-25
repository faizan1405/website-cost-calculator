import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Minus,
  PackagePlus,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ADMIN_PANELS,
  type AdminPanelId,
  INTEGRATIONS,
  INTEGRATION_PRICE,
  PRODUCT_BATCH_PRICE,
  PRODUCT_TIERS,
  type WebsitePackage,
} from '../data/pricingData';
import { formatINR } from '../utils/calculator';

interface AddonsConfiguratorProps {
  selectedPackage: WebsitePackage;
  adminPanelId: AdminPanelId;
  onAdminPanelChange: (id: AdminPanelId) => void;
  selectedIntegrations: string[];
  onToggleIntegration: (id: string) => void;
  onClearIntegrations: () => void;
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
}

export function AddonsConfigurator({
  selectedPackage,
  adminPanelId,
  onAdminPanelChange,
  selectedIntegrations,
  onToggleIntegration,
  onClearIntegrations,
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
}: AddonsConfiguratorProps) {
  const [integrationQuery, setIntegrationQuery] = useState('');

  const filteredIntegrations = useMemo(() => {
    const q = integrationQuery.trim().toLowerCase();
    if (!q) return INTEGRATIONS;
    return INTEGRATIONS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [integrationQuery]);

  const maxProducts = 50 + extraProductBatches * 50;

  return (
    <div className="space-y-8">
      {/* Step 2: Admin Panel */}
      <section aria-labelledby="admin-heading" className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
              Step 2 — Content &amp; Catalogue Control
            </span>
            <h2 id="admin-heading" className="font-display text-lg font-bold text-slate-900">
              Admin Panel (Optional Add-on)
            </h2>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            One-time setup
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {ADMIN_PANELS.map((panel) => {
            const isSelected = panel.id === adminPanelId;
            return (
              <button
                key={panel.id}
                type="button"
                onClick={() => onAdminPanelChange(panel.id)}
                aria-pressed={isSelected}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  isSelected
                    ? 'border-teal-600 bg-teal-50/60 ring-1 ring-teal-600'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{panel.name}</span>
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                    </div>
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-teal-700 tabular-nums">
                    {panel.price === 0 ? '₹0' : formatINR(panel.price)}
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {panel.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-1.5 text-xs text-slate-600">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 3: Integrations */}
      <section aria-labelledby="integrations-heading" className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
              Step 3 — Third-Party Connections
            </span>
            <h2 id="integrations-heading" className="font-display text-lg font-bold text-slate-900">
              Integrations ({formatINR(INTEGRATION_PRICE)} each)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {selectedIntegrations.length > 0 && (
              <button
                type="button"
                onClick={onClearIntegrations}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                Clear ({selectedIntegrations.length})
              </button>
            )}
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 tabular-nums">
              {selectedIntegrations.length} selected •{' '}
              {formatINR(selectedIntegrations.length * INTEGRATION_PRICE)}
            </span>
          </div>
        </div>

        <div className="mt-4 relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={integrationQuery}
            onChange={(e) => setIntegrationQuery(e.target.value)}
            placeholder="Filter integrations (e.g. Payment, CRM, Analytics, WhatsApp)..."
            aria-label="Filter integrations"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredIntegrations.map((item) => {
            const checked = selectedIntegrations.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleIntegration(item.id)}
                aria-pressed={checked}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  checked
                    ? 'border-teal-600 bg-teal-50/70 text-slate-900 ring-1 ring-teal-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{item.name}</div>
                  <div className="text-[11px] text-slate-500">{item.category}</div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                    {formatINR(item.price)}
                  </span>
                  <div
                    className={`flex h-4 w-4 items-center justify-center rounded border ${
                      checked
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Fixed rate applies to each standard integration or setup. Custom API development, complex ERP
          workflows, or expanded functionality are separately scoped. Provider fees, licences, and
          subscriptions are paid by the client.
        </p>
      </section>

      {/* Step 4: Product Listing & Extra Design Revisions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Product Listing */}
        <section aria-labelledby="products-heading" className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
                Step 4 — Catalogue Volume
              </span>
              <h2 id="products-heading" className="font-display text-lg font-bold text-slate-900">
                Initial Product Listing
              </h2>
            </div>
            <PackagePlus className="h-5 w-5 text-teal-600" />
          </div>

          <p className="mt-1 text-xs text-slate-500">
            50 products included in all packages. Extra batches of up to 50 products cost{' '}
            <strong className="text-slate-800">{formatINR(PRODUCT_BATCH_PRICE)}</strong> each.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {PRODUCT_TIERS.map((tier) => {
              const active = extraProductBatches === tier.extraBatches;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onExtraProductBatchesChange(tier.extraBatches)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    active
                      ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-600'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-900">{tier.label}</div>
                  <div className="mt-0.5 text-xs font-bold text-teal-700 tabular-nums">
                    {tier.charge === 0 ? 'Included' : `+${formatINR(tier.charge)}`}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <div>
              <div className="text-xs font-semibold text-slate-800">
                Custom limit: Up to {maxProducts} products
              </div>
              <div className="text-[11px] text-slate-500">
                {extraProductBatches} extra {extraProductBatches === 1 ? 'batch' : 'batches'} (50/batch)
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onExtraProductBatchesChange(Math.max(0, extraProductBatches - 1))}
                disabled={extraProductBatches === 0}
                aria-label="Decrease product batches"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center font-mono text-sm font-bold tabular-nums">
                {extraProductBatches}
              </span>
              <button
                type="button"
                onClick={() => onExtraProductBatchesChange(extraProductBatches + 1)}
                aria-label="Increase product batches"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              <strong>Draft Note:</strong> ₹1,500 is agreed for additional products; charging per
              additional batch of up to 50 is proposed, not yet confirmed.
            </span>
          </div>
        </section>

        {/* Extra Design Revisions + Quote Details */}
        <section aria-labelledby="revisions-heading" className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
                  Step 5 — Revisions &amp; Quote Info
                </span>
                <h2 id="revisions-heading" className="font-display text-lg font-bold text-slate-900">
                  Extra Design Revisions &amp; Tax
                </h2>
              </div>
              <SlidersHorizontal className="h-5 w-5 text-teal-600" />
            </div>

            <p className="mt-1 text-xs text-slate-500">
              {selectedPackage.name} includes{' '}
              <strong className="text-slate-800">{selectedPackage.revisionsIncluded}</strong>{' '}
              {selectedPackage.revisionsIncluded === 1 ? 'round' : 'rounds'}. Each extra round costs{' '}
              <strong className="text-slate-800">
                20% ({formatINR(selectedPackage.extraRevisionCost)})
              </strong>{' '}
              of package price.
            </p>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <div>
                <div className="text-xs font-semibold text-slate-800">
                  Extra revision rounds: {extraRevisionRounds}
                </div>
                <div className="text-[11px] text-slate-500">
                  Total rounds: {selectedPackage.revisionsIncluded + extraRevisionRounds} • Cost:{' '}
                  {formatINR(extraRevisionRounds * selectedPackage.extraRevisionCost)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onExtraRevisionRoundsChange(Math.max(0, extraRevisionRounds - 1))}
                  disabled={extraRevisionRounds === 0}
                  aria-label="Decrease extra revision rounds"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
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
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* GST Toggle */}
            <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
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
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  includeGst ? 'bg-teal-600' : 'bg-slate-300'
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

          {/* Client & Project metadata for Printable / Copy Quote */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label htmlFor="client-name" className="block text-[11px] font-medium text-slate-600">
                Client / Company Name (Optional)
              </label>
              <input
                id="client-name"
                type="text"
                value={clientName}
                onChange={(e) => onClientNameChange(e.target.value)}
                placeholder="e.g. Acme Industrial Ltd."
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="project-name" className="block text-[11px] font-medium text-slate-600">
                Project Title (Optional)
              </label>
              <input
                id="project-name"
                type="text"
                value={projectName}
                onChange={(e) => onProjectNameChange(e.target.value)}
                placeholder="e.g. B2B Product Catalogue"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import {
  ADMIN_PANELS,
  type AdminPanelId,
  INTEGRATIONS,
  PACKAGE_COMPARISON_ROWS,
  PAYMENT_MILESTONES,
  PRODUCT_BATCH_PRICE,
  type PackageId,
  WEBSITE_PACKAGES,
} from '../data/pricingData';

export interface CalculatorState {
  packageId: PackageId;
  adminPanelId: AdminPanelId;
  selectedIntegrations: string[];
  zeroProducts: boolean;
  extraProductBatches: number; // 0 = 1-50 products, 1 = 51-100, 2 = 101-150, etc.
  extraRevisionRounds: number;
  includeGst: boolean;
  gstRatePercent: number;
  clientName: string;
  projectName: string;
}

export interface QuoteBreakdown {
  selectedPackage: (typeof WEBSITE_PACKAGES)[number];
  selectedAdminPanel: (typeof ADMIN_PANELS)[number];
  selectedIntegrationItems: (typeof INTEGRATIONS)[number][];
  basePackageCost: number;
  adminPanelCost: number;
  integrationsCost: number;
  productListingCost: number;
  extraRevisionsCost: number;
  subtotal: number;
  gstAmount: number;
  grandTotal: number;
  milestones: Array<{
    id: string;
    percent: number;
    title: string;
    timing: string;
    colorClass: string;
    amount: number;
  }>;
  productRangeLabel: string;
  totalRevisions: number;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function calculateQuote(state: CalculatorState): QuoteBreakdown {
  const selectedPackage =
    WEBSITE_PACKAGES.find((p) => p.id === state.packageId) ?? WEBSITE_PACKAGES[0];
  const selectedAdminPanel =
    ADMIN_PANELS.find((a) => a.id === state.adminPanelId) ?? ADMIN_PANELS[0];
  const selectedIntegrationItems = INTEGRATIONS.filter((item) =>
    state.selectedIntegrations.includes(item.id)
  );

  const basePackageCost = selectedPackage.price;
  const adminPanelCost = selectedAdminPanel.price;
  const integrationsCost = selectedIntegrationItems.reduce((sum, item) => sum + item.price, 0);
  const effectiveBatches = state.zeroProducts ? 0 : Math.max(0, state.extraProductBatches);
  const productListingCost = effectiveBatches * PRODUCT_BATCH_PRICE;
  const extraRevisionsCost =
    Math.max(0, state.extraRevisionRounds) * selectedPackage.extraRevisionCost;

  const subtotal =
    basePackageCost +
    adminPanelCost +
    integrationsCost +
    productListingCost +
    extraRevisionsCost;

  const gstAmount = state.includeGst ? Math.round((subtotal * state.gstRatePercent) / 100) : 0;
  const grandTotal = subtotal + gstAmount;

  // Calculate 30/30/30/10 milestones accurately so they sum cleanly to grandTotal
  const m1 = Math.round((grandTotal * 30) / 100);
  const m2 = Math.round((grandTotal * 30) / 100);
  const m3 = Math.round((grandTotal * 30) / 100);
  const m4 = grandTotal - (m1 + m2 + m3);
  const milestoneAmounts = [m1, m2, m3, m4];

  const milestones = PAYMENT_MILESTONES.map((m, idx) => ({
    ...m,
    amount: milestoneAmounts[idx] ?? 0,
  }));

  const maxProducts = 50 + effectiveBatches * 50;
  const minProducts = effectiveBatches === 0 ? 1 : maxProducts - 49;
  const productRangeLabel = state.zeroProducts
    ? '0 products (Service / Informational website)'
    : effectiveBatches === 0
      ? '1–50 products (Included FREE)'
      : `${minProducts}–${maxProducts} products`;

  const totalRevisions = selectedPackage.revisionsIncluded + Math.max(0, state.extraRevisionRounds);

  return {
    selectedPackage,
    selectedAdminPanel,
    selectedIntegrationItems,
    basePackageCost,
    adminPanelCost,
    integrationsCost,
    productListingCost,
    extraRevisionsCost,
    subtotal,
    gstAmount,
    grandTotal,
    milestones,
    productRangeLabel,
    totalRevisions,
  };
}

export function buildPlainTextQuote(state: CalculatorState, quote: QuoteBreakdown): string {
  const lines: string[] = [
    'B2B WEBSITE SERVICES — COST QUOTATION',
    '==================================================',
  ];

  if (state.clientName.trim()) lines.push(`Client: ${state.clientName.trim()}`);
  if (state.projectName.trim()) lines.push(`Project: ${state.projectName.trim()}`);
  lines.push(`Date: ${new Date().toLocaleDateString('en-IN')}`);
  lines.push(`Validity: 3 months from date of issue`);
  lines.push('');
  lines.push('1. SELECTED PACKAGE & SCOPE');
  lines.push(`- Package: ${quote.selectedPackage.name} (${quote.selectedPackage.subtitle}) — ${formatINR(quote.basePackageCost)}`);
  lines.push(`- Pages: ${quote.selectedPackage.pagesLabel}`);
  lines.push(`- SEO: ${quote.selectedPackage.seoLevel}`);
  lines.push(`- Estimated Delivery: ${quote.selectedPackage.deliveryDays}`);
  lines.push(`- Technical Support: 6 months post-launch`);
  lines.push('');
  lines.push('2. ADD-ONS & CUSTOMIZATIONS');
  lines.push(`- Admin Panel: ${quote.selectedAdminPanel.name} — ${formatINR(quote.adminPanelCost)}`);
  lines.push(
    `- Integrations (${quote.selectedIntegrationItems.length}): ${
      quote.selectedIntegrationItems.length > 0
        ? quote.selectedIntegrationItems.map((i) => i.name).join(', ')
        : 'None'
    } — ${formatINR(quote.integrationsCost)}`
  );
  lines.push(
    `- Product Listing (${quote.productRangeLabel}): ${
      quote.productListingCost > 0 ? formatINR(quote.productListingCost) : 'Included'
    }`
  );
  lines.push(
    `- Design Revisions (${quote.totalRevisions} total rounds: ${quote.selectedPackage.revisionsIncluded} included + ${state.extraRevisionRounds} extra): ${formatINR(quote.extraRevisionsCost)}`
  );
  lines.push('');
  lines.push('3. INVESTMENT SUMMARY');
  lines.push(`- Subtotal: ${formatINR(quote.subtotal)}`);
  if (state.includeGst) {
    lines.push(`- GST (${state.gstRatePercent}%): ${formatINR(quote.gstAmount)}`);
  } else {
    lines.push(`- GST: Additional as applicable`);
  }
  lines.push(`- GRAND TOTAL: ${formatINR(quote.grandTotal)}`);
  lines.push('');
  lines.push('4. PAYMENT SCHEDULE (30 / 30 / 30 / 10)');
  quote.milestones.forEach((m) => {
    lines.push(`- ${m.percent}% ${m.title} (${m.timing}): ${formatINR(m.amount)}`);
  });

  // Include quick reference of package pages
  const pagesRow = PACKAGE_COMPARISON_ROWS[0];
  if (pagesRow) {
    lines.push('');
    lines.push('Note: Domain, hosting, product data, descriptions, and third-party licences/API fees are provided by the client.');
  }

  return lines.join('\n');
}

export const WHATSAPP_TARGET_NUMBER = '919873721207';

export function buildWhatsAppQuoteUrl(state: CalculatorState, quote: QuoteBreakdown): string {
  const lines: string[] = [
    '*SCALEFLOW — B2B WEBSITE QUOTATION*',
    '----------------------------------------',
  ];

  if (state.clientName.trim()) lines.push(`*Client:* ${state.clientName.trim()}`);
  if (state.projectName.trim()) lines.push(`*Project:* ${state.projectName.trim()}`);
  lines.push(`*Date:* ${new Date().toLocaleDateString('en-IN')}`);
  lines.push(`*Validity:* 3 months from date of issue`);
  lines.push('');
  lines.push('*1. SELECTED PACKAGE & SCOPE*');
  lines.push(`• *Package:* ${quote.selectedPackage.name} (${quote.selectedPackage.subtitle}) — *${formatINR(quote.basePackageCost)}*`);
  lines.push(`• *Pages:* ${quote.selectedPackage.pagesLabel}`);
  lines.push(`• *SEO:* ${quote.selectedPackage.seoLevel}`);
  lines.push(`• *Estimated Delivery:* ${quote.selectedPackage.deliveryDays}`);
  lines.push(`• *Support:* 6 months technical support`);
  lines.push('');
  lines.push('*2. ADD-ONS & CUSTOMIZATIONS*');
  lines.push(`• *Admin Panel:* ${quote.selectedAdminPanel.name} — *${quote.adminPanelCost > 0 ? formatINR(quote.adminPanelCost) : '₹0'}*`);
  lines.push(
    `• *Integrations (${quote.selectedIntegrationItems.length}):* ${
      quote.selectedIntegrationItems.length > 0
        ? quote.selectedIntegrationItems.map((i) => i.name).join(', ')
        : 'None'
    } — *${quote.integrationsCost > 0 ? formatINR(quote.integrationsCost) : '₹0'}*`
  );
  lines.push(
    `• *Product Listing (${quote.productRangeLabel}):* *${
      quote.productListingCost > 0 ? formatINR(quote.productListingCost) : 'Included'
    }*`
  );
  lines.push(
    `• *Design Revisions (${quote.totalRevisions} rounds: ${quote.selectedPackage.revisionsIncluded} included + ${state.extraRevisionRounds} extra):* *${
      quote.extraRevisionsCost > 0 ? formatINR(quote.extraRevisionsCost) : 'Included'
    }*`
  );
  lines.push('');
  lines.push('*3. INVESTMENT SUMMARY*');
  lines.push(`• *Subtotal:* ${formatINR(quote.subtotal)}`);
  if (state.includeGst) {
    lines.push(`• *GST (${state.gstRatePercent}%):* ${formatINR(quote.gstAmount)}`);
  } else {
    lines.push(`• *GST:* Additional as applicable`);
  }
  lines.push(`• *GRAND TOTAL:* *${formatINR(quote.grandTotal)}*`);
  lines.push('');
  lines.push('*4. PAYMENT SCHEDULE (30 / 30 / 30 / 10)*');
  quote.milestones.forEach((m) => {
    lines.push(`• *${m.percent}% ${m.title}* (${m.timing}): *${formatINR(m.amount)}*`);
  });
  lines.push('');
  lines.push(`*5. DELIVERY TIMELINE (${quote.selectedPackage.deliveryDays.toUpperCase()})*`);
  quote.selectedPackage.timelineBreakdown.forEach((stage) => {
    lines.push(`• *${stage.phase} — ${stage.title}* (${stage.daysLabel}): ${stage.description}`);
  });
  lines.push('');
  lines.push('_Note: Domain, hosting, product data, descriptions, and third-party licences/API fees are provided by the client._');

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_TARGET_NUMBER}?text=${text}`;
}

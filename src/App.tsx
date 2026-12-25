import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PrintableQuote } from './components/PrintableQuote';
import { ReferenceTabs } from './components/ReferenceTabs';
import { ScaleFlowLogo } from './components/ScaleFlowLogo';
import { WizardStepper } from './components/WizardStepper';
import { StepAdminPage } from './components/steps/StepAdminPage';
import { StepDetailsPage } from './components/steps/StepDetailsPage';
import { StepFinalQuotePage } from './components/steps/StepFinalQuotePage';
import { StepIntegrationsPage } from './components/steps/StepIntegrationsPage';
import { StepPackagePage } from './components/steps/StepPackagePage';
import { type AdminPanelId, type PackageId } from './data/pricingData';
import { type CalculatorState, calculateQuote, formatINR } from './utils/calculator';

const STORAGE_KEY = 'scaleflow_calculator_state_v1';

const DEFAULT_STATE: CalculatorState = {
  packageId: 'medium',
  adminPanelId: 'none',
  selectedIntegrations: [],
  zeroProducts: false,
  extraProductBatches: 0,
  extraRevisionRounds: 0,
  includeGst: false,
  gstRatePercent: 18,
  clientName: '',
  projectName: '',
};

function loadInitialState(): CalculatorState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CalculatorState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

function parseStepFromHash(): number {
  const match = window.location.hash.match(/^#\/step\/([1-5])$/);
  return match ? Number(match[1]) : 1;
}

export function App() {
  const [state, setState] = useState<CalculatorState>(() => loadInitialState());
  const [currentStep, setCurrentStep] = useState<number>(() => parseStepFromHash());
  const [direction, setDirection] = useState<number>(1);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state]);

  const quote = useMemo(() => calculateQuote(state), [state]);

  // Sync URL hash for real multi-page browser Back/Forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const nextStep = parseStepFromHash();
      setDirection(nextStep >= currentStep ? 1 : -1);
      setCurrentStep(nextStep);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [currentStep]);

  const goToStep = (nextStep: number) => {
    const clamped = Math.max(1, Math.min(5, nextStep));
    setDirection(clamped >= currentStep ? 1 : -1);
    setCurrentStep(clamped);
    window.location.hash = `#/step/${clamped}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPackageAndNext = (packageId: PackageId) => {
    setState((prev) => ({ ...prev, packageId }));
    goToStep(2);
  };

  const handleSelectAdminAndNext = (adminPanelId: AdminPanelId) => {
    setState((prev) => ({ ...prev, adminPanelId }));
    goToStep(3);
  };

  const handleToggleIntegration = (id: string) => {
    setState((prev) => ({
      ...prev,
      selectedIntegrations: prev.selectedIntegrations.includes(id)
        ? prev.selectedIntegrations.filter((item) => item !== id)
        : [...prev.selectedIntegrations, id],
    }));
  };

  const handleReset = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    goToStep(1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#FAF8F4] text-[#121316]">
        {/* Top Champagne Gold Accent Line */}
        <div className="no-print h-1 w-full bg-gradient-to-r from-[#121316] via-[#B8965A] to-[#121316]" />

        {/* Header */}
        <header className="no-print sticky top-0 z-30 border-b border-[#E5DFD3] bg-[#FFFFFF]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => goToStep(1)}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8965A] rounded-xl"
            >
              <ScaleFlowLogo />
            </button>

            <div className="flex items-center gap-2.5">
              <a
                href="#scope-reference"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DFD3] bg-[#F5F2EB] px-3 py-2 text-xs font-semibold text-[#121316] transition hover:border-[#B8965A] hover:text-[#96773F]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#96773F]" />
                <span className="hidden sm:inline">Package Matrix &amp; Terms</span>
              </a>

              <button
                type="button"
                onClick={() => goToStep(5)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#121316] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-neutral-800"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#B8965A]" />
                <span className="text-neutral-300 font-medium hidden sm:inline">
                  {quote.selectedPackage.name}:
                </span>
                <span className="font-mono text-[#D4B475] tabular-nums">
                  {formatINR(quote.grandTotal)}
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Wizard Workspace */}
        <main className="no-print mx-auto max-w-6xl space-y-6 px-4 py-6 pb-20 sm:px-6 lg:px-8 lg:py-8">
          <WizardStepper currentStep={currentStep} onStepClick={goToStep} />

          {/* Animated Multi-Page Step Container */}
          <div className="relative min-h-[420px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {currentStep === 1 && (
                  <StepPackagePage
                    selectedPackageId={state.packageId}
                    onSelectAndNext={handleSelectPackageAndNext}
                    onOpenReference={() => {
                      document
                        .getElementById('scope-reference')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  />
                )}

                {currentStep === 2 && (
                  <StepAdminPage
                    selectedAdminId={state.adminPanelId}
                    onSelectAndNext={handleSelectAdminAndNext}
                    onBack={() => goToStep(1)}
                    onNext={() => goToStep(3)}
                  />
                )}

                {currentStep === 3 && (
                  <StepIntegrationsPage
                    selectedIntegrations={state.selectedIntegrations}
                    onToggleIntegration={handleToggleIntegration}
                    onClearIntegrations={() =>
                      setState((prev) => ({ ...prev, selectedIntegrations: [] }))
                    }
                    onBack={() => goToStep(2)}
                    onNext={() => goToStep(4)}
                  />
                )}

                {currentStep === 4 && (
                  <StepDetailsPage
                    selectedPackage={quote.selectedPackage}
                    zeroProducts={state.zeroProducts}
                    onZeroProductsChange={(zeroProducts) =>
                      setState((prev) => ({
                        ...prev,
                        zeroProducts,
                        extraProductBatches: zeroProducts ? 0 : prev.extraProductBatches,
                      }))
                    }
                    extraProductBatches={state.extraProductBatches}
                    onExtraProductBatchesChange={(extraProductBatches) =>
                      setState((prev) => ({
                        ...prev,
                        zeroProducts: false,
                        extraProductBatches,
                      }))
                    }
                    extraRevisionRounds={state.extraRevisionRounds}
                    onExtraRevisionRoundsChange={(extraRevisionRounds) =>
                      setState((prev) => ({ ...prev, extraRevisionRounds }))
                    }
                    includeGst={state.includeGst}
                    onToggleGst={(includeGst) => setState((prev) => ({ ...prev, includeGst }))}
                    clientName={state.clientName}
                    onClientNameChange={(clientName) =>
                      setState((prev) => ({ ...prev, clientName }))
                    }
                    projectName={state.projectName}
                    onProjectNameChange={(projectName) =>
                      setState((prev) => ({ ...prev, projectName }))
                    }
                    onBack={() => goToStep(3)}
                    onNext={() => goToStep(5)}
                  />
                )}

                {currentStep === 5 && (
                  <StepFinalQuotePage
                    state={state}
                    quote={quote}
                    onBack={() => goToStep(4)}
                    onJumpToStep={goToStep}
                    onReset={handleReset}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Always-visible Package Matrix, SEO Deliverables & Terms */}
          <div className="pt-4">
            <ReferenceTabs selectedPackageId={state.packageId} />
          </div>
        </main>

        {/* Official Scale Flow Footer */}
        <footer className="no-print border-t border-[#E5DFD3] bg-white py-5 text-xs text-neutral-500">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
            <span className="font-semibold text-[#121316]">
              Scale Flow · Strategic Growth Partner
            </span>
            <span>www.joinscaleflow.in · +91 98737 21207</span>
          </div>
        </footer>

        {/* Print-Only Formal Quotation */}
        <PrintableQuote state={state} quote={quote} />
      </div>
    </MotionConfig>
  );
}

export default App;

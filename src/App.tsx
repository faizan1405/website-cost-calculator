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

function parseStepFromHash(): number {
  const match = window.location.hash.match(/^#\/step\/([1-5])$/);
  return match ? Number(match[1]) : 1;
}

export function App() {
  const [state, setState] = useState<CalculatorState>(DEFAULT_STATE);
  const [currentStep, setCurrentStep] = useState<number>(() => parseStepFromHash());
  const [direction, setDirection] = useState<number>(1);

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
    goToStep(1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#FAF8F5] via-amber-50/30 to-stone-100 text-neutral-900">
        {/* Top Gradient Bar */}
        <div className="no-print h-1.5 w-full bg-gradient-to-r from-neutral-950 via-amber-600 to-amber-400" />

        {/* Header */}
        <header className="no-print sticky top-0 z-30 border-b border-amber-200/70 bg-[#FAF8F5]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => goToStep(1)}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl"
            >
              <ScaleFlowLogo />
            </button>

            <div className="flex items-center gap-2.5">
              <a
                href="#scope-reference"
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-800 shadow-xs transition hover:border-amber-500 hover:text-amber-700"
              >
                <BookOpen className="h-3.5 w-3.5 text-amber-600" />
                <span className="hidden sm:inline">Package Matrix &amp; Terms</span>
              </a>

              <button
                type="button"
                onClick={() => goToStep(5)}
                className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-neutral-800"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-neutral-300 font-medium hidden sm:inline">
                  {quote.selectedPackage.name}:
                </span>
                <span className="font-mono text-amber-400 tabular-nums">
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

        {/* Print-Only Formal Quotation */}
        <PrintableQuote state={state} quote={quote} />
      </div>
    </MotionConfig>
  );
}

export default App;

import { Check } from 'lucide-react';
import { motion } from 'motion/react';

export interface WizardStep {
  number: number;
  title: string;
  shortTitle: string;
}

export const WIZARD_STEPS: WizardStep[] = [
  { number: 1, title: 'Website Package', shortTitle: 'Package' },
  { number: 2, title: 'Admin Panel', shortTitle: 'Admin' },
  { number: 3, title: 'Integrations', shortTitle: 'Integrations' },
  { number: 4, title: 'Products & Revisions', shortTitle: 'Details' },
  { number: 5, title: 'Final Quotation', shortTitle: 'Quote' },
];

interface WizardStepperProps {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export function WizardStepper({ currentStep, onStepClick }: WizardStepperProps) {
  const progressPct = ((currentStep - 1) / (WIZARD_STEPS.length - 1)) * 100;

  return (
    <nav aria-label="Calculator Steps" className="w-full">
      <div className="relative rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-xs backdrop-blur-sm sm:px-5 sm:py-3.5">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600 sm:hidden">
          <span>
            Step {currentStep} of {WIZARD_STEPS.length}
          </span>
          <span className="font-bold text-amber-700">
            {WIZARD_STEPS[currentStep - 1]?.title}
          </span>
        </div>

        {/* Progress Track */}
        <div className="mb-2.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neutral-900 via-amber-600 to-amber-400"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </div>

        <ol className="grid grid-cols-5 gap-1.5 sm:gap-3">
          {WIZARD_STEPS.map((step) => {
            const isCompleted = step.number < currentStep;
            const isCurrent = step.number === currentStep;

            return (
              <li key={step.number}>
                <button
                  type="button"
                  onClick={() => onStepClick(step.number)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:justify-start sm:px-3 ${
                    isCurrent
                      ? 'bg-neutral-950 text-white shadow-sm'
                      : isCompleted
                        ? 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                        : 'bg-stone-50 text-neutral-500 hover:bg-stone-100 hover:text-neutral-800'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      isCurrent
                        ? 'bg-amber-500 text-neutral-950'
                        : isCompleted
                          ? 'bg-amber-600 text-white'
                          : 'bg-stone-200 text-neutral-600'
                    }`}
                  >
                    {isCompleted ? <Check className="h-3 w-3" /> : step.number}
                  </span>
                  <span className="hidden truncate md:inline">{step.title}</span>
                  <span className="hidden truncate sm:inline md:hidden">{step.shortTitle}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

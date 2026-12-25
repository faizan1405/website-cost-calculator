export function ScaleFlowLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-200/80 bg-[#FAF8F5] shadow-xs sm:h-12 sm:w-12">
        <img
          src="/scaleflow-logo.jpg"
          alt="ScaleFlow — Strategic Growth Partner"
          className="h-full w-full object-contain p-0.5"
        />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
            Scale<span className="text-amber-600">Flow</span>
          </span>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold tracking-wide text-amber-900 uppercase">
            B2B Pricing
          </span>
        </div>
        <p className="text-[11px] font-medium text-slate-500 sm:text-xs">
          Website Cost &amp; Quotation Calculator
        </p>
      </div>
    </div>
  );
}

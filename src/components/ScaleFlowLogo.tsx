export function ScaleFlowLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#B8965A]/45 bg-[#FAF8F4] shadow-xs sm:h-12 sm:w-12">
        <img
          src="/scaleflow-logo.jpg"
          alt="ScaleFlow — Strategic Growth Partner"
          className="h-full w-full object-contain p-0.5"
        />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-extrabold tracking-tight text-[#121316]">
            SCALE <span className="text-[#96773F]">FLOW</span>
          </span>
          <span className="rounded border border-[#B8965A]/40 bg-[#F5F2EB] px-2 py-0.5 text-[10px] font-bold tracking-widest text-[#96773F] uppercase">
            Quotation
          </span>
        </div>
        <p className="text-[11px] font-medium text-neutral-500 sm:text-xs">
          Website Cost &amp; Scope Calculator
        </p>
      </div>
    </div>
  );
}

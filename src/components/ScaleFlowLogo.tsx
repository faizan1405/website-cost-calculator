export function ScaleFlowLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 via-cyan-600 to-indigo-600 shadow-md shadow-teal-600/20">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          aria-hidden="true"
        >
          <path
            d="M6 21.5C9.5 21.5 11 16 15.5 16C20 16 21.5 10.5 26 10.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M6 15.5C9 15.5 10.5 11 14 11"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="26" cy="10.5" r="2.2" fill="currentColor" />
          <circle cx="6" cy="21.5" r="2" fill="currentColor" fillOpacity="0.85" />
        </svg>
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
            Scale<span className="text-teal-600">Flow</span>
          </span>
          <span className="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-bold tracking-wide text-teal-800 uppercase">
            B2B Pricing
          </span>
        </div>
        <p className="text-xs font-medium text-slate-500">
          Website Cost &amp; Quotation Calculator
        </p>
      </div>
    </div>
  );
}

import { ChevronDown, CircleHelp, TrendingUp } from "lucide-react";

export function TopNav() {
  return (
    <header className="sticky top-0 z-10 border-b border-ink-900/5 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
            <TrendingUp className="h-4.5 w-4.5" strokeWidth={2.5} />
          </span>
          <span className="text-[17px] font-bold tracking-tight text-ink-900">
            OrderBase
          </span>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            aria-label="Help"
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-ink-900/5 hover:text-ink-700"
          >
            <CircleHelp className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-ink-900/5"
          >
            <img
              src="https://i.pravatar.cc/64?img=13"
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-ink-900">
              Shovon Ahmed
            </span>
            <ChevronDown className="h-4 w-4 text-ink-400" />
          </button>
        </div>
      </div>
    </header>
  );
}

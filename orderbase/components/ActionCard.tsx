import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";

export function ActionCard({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  description,
}: {
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      className="group flex w-full items-center gap-4 rounded-xl2 border border-dashed border-ink-900/15 bg-white/60 p-5 text-left transition-all hover:border-brand-400 hover:bg-white hover:shadow-card"
    >
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: iconBg }}
      >
        <Icon className="h-5 w-5" style={{ color: iconColor }} strokeWidth={2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold text-ink-900">
          {title}
        </span>
        <span className="mt-0.5 block text-sm text-ink-500">
          {description}
        </span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-500" />
    </button>
  );
}

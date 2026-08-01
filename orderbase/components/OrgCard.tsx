import type { LucideIcon } from "lucide-react";
import { Check, MoreVertical, Users } from "lucide-react";

export type OrgRole = "Owner" | "Manager" | "Support";

export interface Organization {
  name: string;
  domain: string;
  role: OrgRole;
  members: number;
  joinedOn: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  selected?: boolean;
}

const roleBadgeStyles: Record<OrgRole, string> = {
  Owner: "bg-brand-100 text-brand-700",
  Manager: "bg-emerald-100 text-emerald-700",
  Support: "bg-indigo-100 text-indigo-700",
};

export function OrgCard({ org }: { org: Organization }) {
  const Icon = org.icon;

  return (
    <div
      className={[
        "group relative flex flex-col rounded-xl2 border bg-white p-6 transition-all duration-200",
        org.selected
          ? "border-brand-500 shadow-cardHover ring-1 ring-brand-500"
          : "border-ink-900/8 shadow-card hover:-translate-y-0.5 hover:shadow-cardHover",
      ].join(" ")}
    >
      {org.selected ? (
        <span className="absolute right-5 top-5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      ) : (
        <button
          type="button"
          aria-label={`More options for ${org.name}`}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-ink-900/5 hover:text-ink-700"
        >
          <MoreVertical className="h-4.5 w-4.5" />
        </button>
      )}

      <span
        className="flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{ backgroundColor: org.iconBg }}
      >
        <Icon className="h-6 w-6" style={{ color: org.iconColor }} strokeWidth={2} />
      </span>

      <h3 className="mt-4 text-lg font-bold text-ink-900">{org.name}</h3>
      <a
        href={`https://${org.domain}`}
        className="mt-0.5 text-sm font-medium text-brand-500 hover:underline"
      >
        {org.domain}
      </a>

      <span
        className={[
          "mt-3 inline-flex w-fit items-center rounded-md px-2.5 py-1 text-xs font-semibold",
          roleBadgeStyles[org.role],
        ].join(" ")}
      >
        {org.role}
      </span>

      <div className="mt-4 space-y-2 border-t border-ink-900/6 pt-4 text-sm text-ink-500">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-ink-400" />
          <span>{org.members} Members</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-4 w-4 items-center justify-center text-ink-400">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path
                d="M12 8v4l3 2M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>Joined on {org.joinedOn}</span>
        </div>
      </div>

      <button
        type="button"
        className={[
          "mt-6 w-full rounded-lg py-2.5 text-sm font-semibold transition-colors",
          org.selected
            ? "bg-brand-500 text-white shadow-sm hover:bg-brand-600"
            : "border border-ink-900/10 text-ink-900 hover:bg-ink-900/5",
        ].join(" ")}
      >
        Go to Dashboard
      </button>
    </div>
  );
}

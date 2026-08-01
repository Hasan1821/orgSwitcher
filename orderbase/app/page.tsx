import { Package, Plus, ShieldCheck, ShoppingBag, UserPlus } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { OrgCard, type Organization } from "@/components/OrgCard";
import { ActionCard } from "@/components/ActionCard";

const organizations: Organization[] = [
  {
    name: "Fashion Hub",
    domain: "fashionhub.orderbase.com",
    role: "Owner",
    members: 8,
    joinedOn: "Jan 12, 2024",
    icon: ShoppingBag,
    iconBg: "#FFE8DC",
    iconColor: "#E35F35",
    selected: true,
  },
  {
    name: "Shoe Store",
    domain: "shoestore.orderbase.com",
    role: "Manager",
    members: 5,
    joinedOn: "Feb 2, 2024",
    icon: Package,
    iconBg: "#DCF5E6",
    iconColor: "#1FA971",
  },
  {
    name: "Gadget Zone",
    domain: "gadgetzone.orderbase.com",
    role: "Support",
    members: 3,
    joinedOn: "Mar 18, 2024",
    icon: Package,
    iconBg: "#E8E6FD",
    iconColor: "#6D5EF0",
  },
];

export default function OrganizationSwitcherPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <TopNav />

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-14">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-ink-900">
            Welcome back, Shovon{" "}
            <span aria-hidden className="inline-block">
              👋
            </span>
          </h1>
          <p className="mt-2 text-[15px] text-ink-500">
            You have access to multiple organizations.
          </p>
        </div>

        <h2 className="mt-12 text-center text-[26px] font-extrabold tracking-tight text-ink-900">
          Choose an organization to continue
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {organizations.map((org) => (
            <OrgCard key={org.name} org={org} />
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl items-center gap-4">
          <span className="h-px flex-1 bg-ink-900/10" />
          <span className="text-sm font-medium text-ink-400">or</span>
          <span className="h-px flex-1 bg-ink-900/10" />
        </div>

        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          <ActionCard
            icon={Plus}
            iconBg="#FFE8DC"
            iconColor="#E35F35"
            title="Create New Organization"
            description="Start a new organization and manage your business"
          />
          <ActionCard
            icon={UserPlus}
            iconBg="#E8E6FD"
            iconColor="#6D5EF0"
            title="Join an Organization"
            description="Join an existing organization using an invite link"
          />
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-xl bg-ink-900/[0.03] px-5 py-4">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <ShieldCheck className="h-4.5 w-4.5" />
          </span>
          <p className="text-sm text-ink-700">
            <span className="font-semibold text-ink-900">Secure &amp; Private. </span>
            Your data is 100% secure and only visible to your organization
            members.
          </p>
        </div>
      </main>

      <footer className="relative z-10 border-t border-ink-900/6 px-6 py-5">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-3 text-sm text-ink-400 sm:flex-row">
          <span>© 2024 OrderBase. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-ink-700">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-ink-700">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>

      {/* Decorative storefront illustration, bottom-right */}
      <svg
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-[420px] w-[420px] opacity-[0.5] lg:block"
        viewBox="0 0 400 400"
        fill="none"
      >
        <rect x="120" y="90" width="180" height="260" rx="6" fill="#EDEBFB" />
        <rect x="140" y="115" width="40" height="40" rx="4" fill="#DAD6F7" />
        <rect x="200" y="115" width="40" height="40" rx="4" fill="#DAD6F7" />
        <rect x="140" y="175" width="40" height="40" rx="4" fill="#DAD6F7" />
        <rect x="200" y="175" width="40" height="40" rx="4" fill="#DAD6F7" />
        <rect x="150" y="270" width="100" height="80" rx="4" fill="#DAD6F7" />
        <rect x="110" y="80" width="200" height="14" rx="4" fill="#C9C3F2" />
        <line x1="205" y1="80" x2="205" y2="30" stroke="#C9C3F2" strokeWidth="4" />
        <rect x="205" y="26" width="34" height="20" rx="2" fill="#C9C3F2" />
        <circle cx="60" cy="330" r="22" fill="#E3E0F9" />
        <circle cx="340" cy="340" r="16" fill="#E3E0F9" />
      </svg>
    </div>
  );
}

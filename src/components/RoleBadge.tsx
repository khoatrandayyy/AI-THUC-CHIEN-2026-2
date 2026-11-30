import type { Role } from "@/lib/schemas";

const ROLE_META: Record<Role, { label: string; className: string }> = {
  PM: {
    label: "Product Manager",
    className: "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
  },
  BA: {
    label: "Business Analyst",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  },
  FE: {
    label: "Frontend Engineer",
    className: "bg-sky-50 text-sky-700 ring-sky-600/20",
  },
  BE: {
    label: "Backend Engineer",
    className: "bg-amber-50 text-amber-800 ring-amber-600/20",
  },
};

export function RoleBadge({
  role,
  showFullLabel = false,
}: {
  role: Role;
  showFullLabel?: boolean;
}) {
  const meta = ROLE_META[role];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${meta.className}`}
    >
      <span>{role}</span>
      {showFullLabel ? (
        <span className="font-normal opacity-80">· {meta.label}</span>
      ) : null}
    </span>
  );
}

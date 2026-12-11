import type { VehicleStatus } from "@/lib/inventory";
import { STATUS_LABELS } from "@/lib/vehicle-format";

const STYLES: Record<VehicleStatus, { badge: string; dot: string }> = {
  available: { badge: "bg-ink text-white", dot: "bg-emerald-400" },
  reserved: { badge: "bg-white text-ink ring-1 ring-line", dot: "bg-brand" },
  "coming-soon": { badge: "bg-white text-ink ring-1 ring-line", dot: "bg-amber-500" },
  sold: { badge: "bg-white text-muted ring-1 ring-line", dot: "bg-muted" },
};

/** Availability label with a small coloured dot. Only Available is filled charcoal. */
export function StatusBadge({ status }: { status: VehicleStatus }) {
  const style = STYLES[status];
  return (
    <span
      data-testid="status-badge"
      data-status={status}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] ${style.badge}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {STATUS_LABELS[status]}
    </span>
  );
}

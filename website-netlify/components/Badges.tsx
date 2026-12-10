import type { VehicleStatus } from "@/lib/inventory";
import { STATUS_LABELS } from "@/lib/vehicle-format";

/** Availability label: charcoal for Available, white for Coming Soon, each with a small coloured dot. */
export function StatusBadge({ status }: { status: VehicleStatus }) {
  const available = status === "available";
  return (
    <span
      data-testid="status-badge"
      data-status={status}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] ${
        available ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-line"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${available ? "bg-emerald-400" : "bg-amber-500"}`}
      />
      {STATUS_LABELS[status]}
    </span>
  );
}

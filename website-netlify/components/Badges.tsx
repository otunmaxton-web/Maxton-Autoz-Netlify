import { Camera } from "lucide-react";
import type { VehicleStatus } from "@/lib/inventory";
import { STATUS_LABELS } from "@/lib/vehicle-format";

export function StatusBadge({ status }: { status: VehicleStatus }) {
  const available = status === "available";
  return (
    <span
      data-testid="status-badge"
      data-status={status}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        available ? "bg-emerald-700 text-white" : "bg-white text-ink ring-1 ring-line"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${available ? "bg-white" : "bg-amber-500"}`}
      />
      {STATUS_LABELS[status]}
    </span>
  );
}

export function PhotosComingSoonBadge() {
  return (
    <span
      data-testid="photos-coming-soon"
      className="inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-white"
    >
      <Camera size={13} aria-hidden="true" />
      Photos Coming Soon
    </span>
  );
}

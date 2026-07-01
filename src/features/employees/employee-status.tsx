import { Badge } from "@/components/ui/badge";
import type { EmployeeStatus } from "@/data/types";

const STATUS_META: Record<EmployeeStatus, { tone: "success" | "warning" | "neutral" | "danger"; label: string }> = {
  active: { tone: "success", label: "Active" },
  ooo: { tone: "warning", label: "OOO" },
  paused: { tone: "neutral", label: "Paused" },
  deactivated: { tone: "danger", label: "Deactivated" },
};

export function StatusBadge({ status, note }: { status: EmployeeStatus; note?: string }) {
  const meta = STATUS_META[status];
  return <Badge tone={meta.tone}>{note ?? meta.label}</Badge>;
}

export function YesNoBadge({ value, onLabel = "Yes", offLabel = "No" }: { value: boolean; onLabel?: string; offLabel?: string }) {
  return value ? <Badge tone="info">{onLabel}</Badge> : <Badge tone="neutral">{offLabel}</Badge>;
}

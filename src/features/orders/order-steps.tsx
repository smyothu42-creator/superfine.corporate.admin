import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Select Items", "Delivery Details", "Review & Commit"];

/** Progress indicator for the Place Large Order flow. */
export function OrderSteps({ current }: { current: number }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-card">
      {STEPS.map((label, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <div
            key={label}
            className={cn(
              "flex flex-1 items-center gap-2.5 rounded-xl px-4 py-2.5 text-[13px] transition-colors",
              active ? "bg-teal-wash font-semibold text-teal-deep" : "text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-2xs font-bold",
                done && "bg-success text-white",
                active && "bg-primary text-primary-foreground",
                !done && !active && "border border-border text-muted-foreground",
              )}
            >
              {done ? <Check className="size-3.5" /> : index + 1}
            </span>
            <span className="hidden sm:inline">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { OrderingActivityView } from "@/features/employees/ordering-activity-view";

export const metadata: Metadata = { title: "Ordering Activity — Superfine Kitchen" };

export default function OrderingActivityPage() {
  return (
    <>
      <PageHeader title="Ordering Activity" description="See who has ordered and who hasn't yet" />
      <OrderingActivityView />
    </>
  );
}

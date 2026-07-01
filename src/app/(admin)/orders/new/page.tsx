import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { PlaceOrderWizard } from "@/features/orders/place-order-wizard";

export const metadata: Metadata = { title: "Place Large Order — Superfine Kitchen" };

export default function PlaceOrderPage() {
  return (
    <>
      <PageHeader
        title="Place Large Order"
        description="Build a family-style or bulk order on behalf of your company"
      />
      <Suspense fallback={null}>
        <PlaceOrderWizard />
      </Suspense>
    </>
  );
}

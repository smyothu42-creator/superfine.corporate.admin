import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { PayLaterView } from "@/features/employees/pay-later-view";

export const metadata: Metadata = { title: "Pay-Later Permission — Superfine Kitchen" };

export default function PayLaterPage() {
  return (
    <>
      <PageHeader title="Pay-Later Permission" description="See which employees can bill orders to the company" />
      <PayLaterView />
    </>
  );
}

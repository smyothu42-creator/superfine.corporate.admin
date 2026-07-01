import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { FlagIssueView } from "@/features/orders/flag-issue-view";

export const metadata: Metadata = { title: "Flag an Issue — Superfine Kitchen" };

export default function FlagIssuePage() {
  return (
    <>
      <PageHeader title="Flag an Issue" description="Report a problem with an order to Superfine Kitchen" />
      <Suspense fallback={null}>
        <FlagIssueView />
      </Suspense>
    </>
  );
}

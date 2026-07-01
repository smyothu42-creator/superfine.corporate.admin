import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { AccountView } from "@/features/account/account-view";

export const metadata: Metadata = { title: "Account & Profile — Superfine Kitchen" };

export default function AccountPage() {
  return (
    <>
      <PageHeader
        title="Account & Profile"
        description="Your details, admins, company info, saved addresses, contract terms and permissions"
      />
      <AccountView />
    </>
  );
}

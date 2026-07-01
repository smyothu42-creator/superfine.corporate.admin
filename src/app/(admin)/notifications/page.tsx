import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { NotificationsView } from "@/features/notifications/notifications-view";

export const metadata: Metadata = { title: "Notifications — Superfine Kitchen" };

export default function NotificationsPage() {
  return (
    <>
      <PageHeader
        title="Notification Preferences"
        description="Choose what you're alerted about and where"
      />
      <NotificationsView />
    </>
  );
}

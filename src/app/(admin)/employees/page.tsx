import type { Metadata } from "next";
import Link from "next/link";
import { UserPlus, Upload, CalendarOff, Activity } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { EmployeesView } from "@/features/employees/employees-view";

export const metadata: Metadata = { title: "Employees — Superfine Kitchen" };

export default function EmployeesPage() {
  return (
    <>
      <PageHeader
        title="Employee Management"
        description="Add, pause, remove, and order on behalf of your team — no email to SFK required"
        actions={
          <>
            <Button asChild variant="ghost" size="sm">
              <Link href="/employees/activity">
                <Activity className="size-4" /> Ordering Activity
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/employees/add">
                <UserPlus className="size-4" /> Add Employee
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/employees/add?mode=bulk">
                <Upload className="size-4" /> Bulk Import
              </Link>
            </Button>
            <Button asChild variant="warning" size="sm">
              <Link href="/employees/ooo">
                <CalendarOff className="size-4" /> Mark Company OOO
              </Link>
            </Button>
          </>
        }
      />
      <EmployeesView />
    </>
  );
}

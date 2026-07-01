import type { Metadata } from "next";
import { MarkOooForm } from "@/features/employees/mark-ooo-form";

export const metadata: Metadata = { title: "Mark Out of Office — Superfine Kitchen" };

export default function MarkOooPage() {
  return <MarkOooForm />;
}

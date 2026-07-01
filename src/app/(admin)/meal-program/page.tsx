import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { MealProgramView } from "@/features/meal-program/meal-program-view";

export const metadata: Metadata = { title: "Meal Program — Superfine Kitchen" };

export default function MealProgramPage() {
  return (
    <>
      <PageHeader
        title="Meal Program"
        description="View your company's contracted menu and program policy"
      />
      <MealProgramView />
    </>
  );
}

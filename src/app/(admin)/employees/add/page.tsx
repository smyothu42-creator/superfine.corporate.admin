import type { Metadata } from "next";
import { Suspense } from "react";
import { AddEmployeeForm } from "@/features/employees/add-employee-form";

export const metadata: Metadata = { title: "Add Employee — Superfine Kitchen" };

export default function AddEmployeePage() {
  return (
    <Suspense fallback={null}>
      <AddEmployeeForm />
    </Suspense>
  );
}

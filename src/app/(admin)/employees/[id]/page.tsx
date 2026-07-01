import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmployeeDetailView } from "@/features/employees/employee-detail-view";
import { employees, getEmployee } from "@/data/employees";

export function generateStaticParams() {
  return employees.map((e) => ({ id: e.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const employee = getEmployee(params.id);
  return { title: employee ? `${employee.name} — Employees` : "Employee" };
}

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  const employee = getEmployee(params.id);
  if (!employee) notFound();
  return <EmployeeDetailView employee={employee} />;
}

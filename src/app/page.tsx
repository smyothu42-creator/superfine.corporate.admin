import { redirect } from "next/navigation";

/**
 * Entry point. The Corporate Admin product opens at the company sign-in screen;
 * authenticated admins land on the Dashboard (see /dashboard).
 */
export default function HomePage() {
  redirect("/login");
}

import { redirect } from "next/navigation";
import { adminExists, getAllReviews } from "@/lib/db"; import { isAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin"; import ReviewsClient from "./client";
export const dynamic = "force-dynamic"; export const metadata = { title: "Admin Reviews", robots: { index: false } };
export default async function Page() {
  if (!adminExists()) redirect("/admin/setup"); if (!(await isAdmin())) redirect("/admin/login");
  return <AdminShell title="Reviews"><ReviewsClient initial={getAllReviews()} /></AdminShell>;
}

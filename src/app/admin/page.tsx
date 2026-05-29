import { redirect } from "next/navigation";
import { getCurrentDbUser } from "@/lib/auth";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentDbUser();
  if (!user) redirect("/sign-in");
  if (user.role !== "ADMIN") {
    return (
      <div className="container py-24 text-center">
        <h1 className="font-display text-4xl font-bold">Forbidden</h1>
        <p className="mt-4 text-muted-foreground">
          You don't have admin access. Add your email to{" "}
          <code className="px-1 py-0.5 rounded bg-muted">ADMIN_EMAILS</code> in
          your env to grant admin rights.
        </p>
      </div>
    );
  }

  return <AdminDashboard />;
}

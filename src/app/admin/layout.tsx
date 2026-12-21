import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/session";
import AdminTheme from "@/components/admin/AdminTheme";
import type { AdminLayoutProps } from "@/types/pages";

export const metadata: Metadata = { title: "Panel admina", robots: { index: false } };
export const dynamic = "force-dynamic";

const AdminLayout = async ({ children }: AdminLayoutProps) => {
  await requireAdmin();
  return (
    <AdminTheme>
      <div className="container page">{children}</div>
    </AdminTheme>
  );
};

export default AdminLayout;

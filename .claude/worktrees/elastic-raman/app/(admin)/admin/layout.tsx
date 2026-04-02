import Navbar from "../_components/Navbar";
import Sidebar from "../_components/Sidebar";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-server";

export const metadata = {
  title: "Admin | Kemal Store",
  description: `Admin for e-commerce, selling products, and new productivity`,
};

const AdminLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getSession();

  if (!session?.user || session.user.role !== "admin") {
    redirect("/sign-in");
  }

  return (
    <div className="h-full">
      <Navbar />
      <main className="pt-14 flex h-full gap-x-7">
        <div className="w-64 shrink-0 hidden md:block">
          <Sidebar />
        </div>
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;

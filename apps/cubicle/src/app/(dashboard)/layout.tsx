import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import type { ReactElement } from "react";

export default function DashboardLayout({
  children,
}: {
  children: ReactElement;
}) {
  return (
    <div className="relative">
      <Sidebar />

      <div className="md:ml-[70px] pb-4">
        <Header />
        <div className="px-4 md:px-8 pt-6">{children}</div>
      </div>
    </div>
  );
}

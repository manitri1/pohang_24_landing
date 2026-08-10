import type { Metadata } from "next";
import AdminTable from "@/components/AdminTable";

export const metadata: Metadata = {
  title: "관리자 | POHANG 24/7",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminTable />;
}

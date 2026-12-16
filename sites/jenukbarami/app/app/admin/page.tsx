import type { Metadata } from "next";
import { AdminConsoleClient } from "@/components/amethyst/AdminConsoleClient";

export const metadata: Metadata = {
  title: "Admin Console",
  description: "แผงควบคุมจัดการ App Config สำหรับผู้ดูแลระบบแอปเจ๊นุ๊กบารมี",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AmethystAdminPage() {
  return <AdminConsoleClient />;
}

import { redirect } from "next/navigation";

export default function AppAdminRedirect() {
  redirect("/app/admin.html");
}

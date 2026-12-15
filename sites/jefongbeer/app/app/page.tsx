import { redirect } from "next/navigation";

export default function AppLandingRedirect() {
  redirect("/app/index.html");
}

import { notFound } from "next/navigation";
import { connection } from "next/server";

export async function assertDesignSystemPreview() {
  await connection();
  if (process.env.DESIGN_SYSTEM_PREVIEW !== "1") notFound();
}

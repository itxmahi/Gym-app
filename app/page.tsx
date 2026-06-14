import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/auth";

export default async function Home() {
  const c = (await cookies()).get("session")?.value;
  const session = await decrypt(c);

  if (session) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }

  return null;
}

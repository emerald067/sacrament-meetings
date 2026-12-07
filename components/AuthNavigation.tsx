import { connection } from "next/server";
import { auth } from "@/auth";
import NavLinks from "@/components/NavLinks";

export default async function AuthNavigation() {
  await connection();

  const session = await auth();

  return (
    <NavLinks
      isLoggedIn={!!session?.user}
      userName={session?.user?.name ?? null}
    />
  );
}
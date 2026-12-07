"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOutUser } from "@/lib/auth-actions";

interface NavLinksProps {
  isLoggedIn: boolean;
  userName: string | null;
}

const links = [
  { name: "Home", href: "/" },
  { name: "All Meetings", href: "/meetings" },
  { name: "Current Meeting", href: "/meetings/current" },
];

export default function NavLinks({
  isLoggedIn,
  userName,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav className="bg-blue-800 px-6 py-3">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center gap-6">
        {links.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href === "/meetings" &&
              pathname.startsWith("/meetings/") &&
              pathname !== "/meetings/current");

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-white transition-colors hover:text-yellow-300 ${
                  isActive ? "font-bold underline" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          );
        })}

        {isLoggedIn ? (
          <>
            <li>
              <Link
                href="/meetings/new"
                className="text-white transition-colors hover:text-yellow-300"
              >
                Create Meeting
              </Link>
            </li>

            <li className="ml-auto flex items-center gap-4">
              <span className="text-sm text-white">
                {userName ?? "Bishopric"}
              </span>

              <form action={signOutUser}>
                <button
                  type="submit"
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Sign Out
                </button>
              </form>
            </li>
          </>
        ) : (
          <li className="ml-auto">
            <Link
              href="/login"
              className="rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-blue-950 hover:bg-yellow-400"
            >
              Bishopric Sign In
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
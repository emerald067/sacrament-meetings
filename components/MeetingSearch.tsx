"use client";

import { useDebouncedCallback } from "use-debounce";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

export default function MeetingSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (term.trim()) {
      params.set("query", term.trim());
    } else {
      params.delete("query");
    }

    // A new search starts on the first page.
    params.set("page", "1");

    router.replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <label className="mb-6 block">
      <span className="mb-2 block font-medium">
        Search meetings
      </span>

      <input
        key={searchParams.get("query") ?? ""}
        type="search"
        defaultValue={searchParams.get("query") ?? ""}
        onChange={(event) => handleSearch(event.target.value)}
        aria-label="Search meetings by speaker, presiding, conducting, or meeting type"
        placeholder="Search meetings..."
        className="w-full rounded-md border border-gray-300 px-4 py-2"
      />
    </label>
  );
}
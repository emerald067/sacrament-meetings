import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import MeetingCard from "@/components/MeetingCard";
import MeetingSearch from "@/components/MeetingSearch";
import Pagination from "@/components/Pagination";
import { searchMeetings } from "@/lib/meetings-db";

type MeetingsPageProps = {
  searchParams: Promise<{
    query?: string;
    page?: string;
  }>;
};

export default async function MeetingsPage({
  searchParams,
}: MeetingsPageProps) {
  const params = await searchParams;

  const query = params.query ?? "";
  const requestedPage = Number(params.page ?? "1");

  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const { meetings, totalCount } = await searchMeetings(
    query,
    currentPage,
  );

  const totalPages = Math.ceil(totalCount / 5);

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-blue-900">
        All Sacrament Meetings
      </h1>

      <div className="mb-6">
        <Link
          href="/meetings/new"
          className="inline-block rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
        >
          + Create New Meeting
        </Link>
      </div>

      <Suspense fallback={<p>Loading search...</p>}>
        <MeetingSearch />
      </Suspense>

      {meetings.length > 0 ? (
        <>
          <div className="grid gap-6 md:grid-cols-2">
            {meetings.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>

          <Suspense fallback={<p>Loading pagination...</p>}>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
            />
          </Suspense>
        </>
      ) : (
        <p className="rounded-lg bg-white p-6 text-gray-600 shadow-sm">
          No sacrament meetings match your search.
        </p>
      )}
    </div>
  );
}

export const metadata: Metadata = {
  title: "All Meetings",
  description:
    "Browse, search, and view scheduled sacrament meetings.",
};
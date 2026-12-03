import Link from "next/link";

export default function MeetingNotFound() {
  return (
    <main className="mx-auto max-w-2xl space-y-5 p-8 text-center">
      <h1 className="text-3xl font-bold">
        Meeting Not Found
      </h1>

      <p>
        Sorry, the meeting you are looking for does not exist.
      </p>

      <Link
        href="/meetings"
        className="inline-block rounded-md bg-blue-700 px-5 py-2 text-white"
      >
        Return to Meetings
      </Link>
    </main>
  );
}
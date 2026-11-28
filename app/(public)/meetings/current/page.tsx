import { getMeetings } from "@/lib/meetings-db";
import { redirect } from "next/navigation";

export default async function CurrentMeetingPage() {
  const meetings = (await getMeetings()).sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  const latestMeeting = meetings[0];

  if (!latestMeeting) {
    redirect("/meetings");
  }

  redirect(`/meetings/${latestMeeting.id}`);
}
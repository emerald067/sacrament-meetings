import { Suspense } from "react";
import { notFound } from "next/navigation";

import MeetingForm from "@/components/MeetingForm";
import { updateMeeting } from "@/lib/actions";
import { getMeetingById } from "@/lib/meetings-db";

interface EditMeetingPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditMeetingPage({
  params,
}: EditMeetingPageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-3xl p-6">
          <p>Loading meeting information...</p>
        </main>
      }
    >
      <EditMeetingContent params={params} />
    </Suspense>
  );
}

async function EditMeetingContent({
  params,
}: EditMeetingPageProps) {
  const { id } = await params;
  const meetingId = Number(id);

  if (!Number.isInteger(meetingId) || meetingId <= 0) {
    notFound();
  }

  const meeting = await getMeetingById(meetingId);

  if (!meeting) {
    notFound();
  }

  const updateAction = updateMeeting.bind(null, meetingId);

  return (
    <main className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">
        Edit Sacrament Meeting
      </h1>

      <MeetingForm
        action={updateAction}
        meeting={meeting}
      />
    </main>
  );
}
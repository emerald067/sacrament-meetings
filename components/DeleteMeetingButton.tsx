import { deleteMeeting } from "@/lib/actions";

interface DeleteMeetingButtonProps {
  id: number;
}

export default function DeleteMeetingButton({
  id,
}: DeleteMeetingButtonProps) {
  return (
    <form action={deleteMeeting}>
      <input type="hidden" name="id" value={id} />

      <button
        type="submit"
        className="rounded-md bg-red-600 px-3 py-2 text-white"
      >
        Delete
      </button>
    </form>
  );
}
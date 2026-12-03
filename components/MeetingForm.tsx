"use client";

import { useActionState } from "react";
import type { SacramentMeeting } from "@/lib/types";
import type { State } from "@/lib/actions";

interface MeetingFormProps {
    action: (
        prevState: State,
        formData: FormData,
    ) => Promise<State>;
    meeting?: SacramentMeeting;
}

const initialState: State = {
    message: "",
    errors: {},
};

export default function MeetingForm({
    action,
    meeting,
}: MeetingFormProps) {
    const [state, formAction, isPending] = useActionState(
        action,
        initialState,
    );

    const error = (field: string) =>
        state.errors?.[field]?.join(", ");

    const fieldClass =
        "w-full rounded-md border border-gray-300 p-2";

    return (
        <form action={formAction} className="space-y-5">
            <div>
                <label htmlFor="date">Meeting date</label>
                <input
                    id="date"
                    name="date"
                    type="date"
                    defaultValue={meeting?.date}
                    required
                    aria-describedby="date-error"
                    className={fieldClass}
                />
                <p id="date-error" aria-live="polite" className="text-red-600">
                    {error("date")}
                </p>
            </div>

            <div>
                <label htmlFor="meetingType">Meeting type</label>
                <select
                    id="meetingType"
                    name="meetingType"
                    defaultValue={meeting?.meetingType ?? "regular"}
                    className={fieldClass}
                    aria-describedby="meetingType-error"
                >
                    <option value="regular">Regular</option>
                    <option value="testimony">Testimony</option>
                    <option value="stake">Stake</option>
                    <option value="general">General</option>
                </select>
                <p id="meetingType-error" aria-live="polite" className="text-red-600">
                    {error("meetingType")}
                </p>
            </div>

            {([
                ["presiding", "Presiding", meeting?.presiding],
                ["conducting", "Conducting", meeting?.conducting],
                ["openingPrayer", "Opening prayer", meeting?.openingPrayer],
                ["closingPrayer", "Closing prayer", meeting?.closingPrayer],
            ] as const).map(([name, label, value]) => (
                <div key={name}>
                    <label htmlFor={name}>{label}</label>

                    <input
                        id={name}
                        name={name}
                        defaultValue={value ?? ""}
                        required
                        className={fieldClass}
                        aria-describedby={`${name}-error`}
                    />

                    <p
                        id={`${name}-error`}
                        aria-live="polite"
                        className="text-red-600"
                    >
                        {error(name)}
                    </p>
                </div>
            ))}

            {[
                {
                    name: "openingHymn",
                    label: "Opening hymn",
                    hymn: meeting?.openingHymn,
                },
                {
                    name: "sacramentHymn",
                    label: "Sacrament hymn",
                    hymn: meeting?.sacramentHymn,
                },
                {
                    name: "closingHymn",
                    label: "Closing hymn",
                    hymn: meeting?.closingHymn,
                },
            ].map(({ name, label, hymn }) => (
                <fieldset key={name} className="space-y-2">
                    <legend className="font-semibold">{label}</legend>

                    <label htmlFor={`${name}Number`}>Hymn number</label>
                    <input
                        id={`${name}Number`}
                        name={`${name}Number`}
                        type="number"
                        min="1"
                        defaultValue={hymn?.number}
                        required
                        className={fieldClass}
                        aria-describedby={`${name}Number-error`}
                    />
                    <p
                        id={`${name}Number-error`}
                        aria-live="polite"
                        className="text-red-600"
                    >
                        {error(`${name}Number`)}
                    </p>

                    <label htmlFor={`${name}Title`}>Hymn title</label>
                    <input
                        id={`${name}Title`}
                        name={`${name}Title`}
                        defaultValue={hymn?.title}
                        required
                        className={fieldClass}
                        aria-describedby={`${name}Title-error`}
                    />
                    <p
                        id={`${name}Title-error`}
                        aria-live="polite"
                        className="text-red-600"
                    >
                        {error(`${name}Title`)}
                    </p>
                </fieldset>
            ))}

            <div>
                <label htmlFor="speakers">
                    Speakers (one per line: Name|Topic)
                </label>
                <textarea
                    id="speakers"
                    name="speakers"
                    defaultValue={
                        meeting?.speakers
                            .filter((speaker) => speaker.type === "speaker")
                            .map((speaker) => `${speaker.name}|${speaker.topic}`)
                            .join("\n")
                    }
                    required
                    rows={4}
                    className={fieldClass}
                    aria-describedby="speakers-error"
                />
                <p id="speakers-error" aria-live="polite" className="text-red-600">
                    {error("speakers")}
                </p>
            </div>

            <div>
                <label htmlFor="announcements">
                    Announcements (one per line)
                </label>
                <textarea
                    id="announcements"
                    name="announcements"
                    defaultValue={meeting?.announcements?.join("\n")}
                    rows={3}
                    className={fieldClass}
                    aria-describedby="announcements-error"
                />
                <p id="announcements-error" aria-live="polite" className="text-red-600">
                    {error("announcements")}
                </p>
            </div>

            <div>
                <label htmlFor="wardBusiness">
                    Ward business (one item per line)
                </label>
                <textarea
                    id="wardBusiness"
                    name="wardBusiness"
                    defaultValue={meeting?.wardBusiness
                        .map((item) => item.description)
                        .join("\n")}
                    rows={3}
                    className={fieldClass}
                    aria-describedby="wardBusiness-error"
                />
                <p id="wardBusiness-error" aria-live="polite" className="text-red-600">
                    {error("wardBusiness")}
                </p>
            </div>

            <div>
                <label htmlFor="stakeBusiness">
                    Stake business
                </label>
                <input
                    id="stakeBusiness"
                    name="stakeBusiness"
                    type="checkbox"
                    defaultChecked={meeting?.stakeBusiness}
                />
            </div>

            {state.message && (
                <p role="alert" className="text-red-600">
                    {state.message}
                </p>
            )}

            <button
                type="submit"
                disabled={isPending}
                className="rounded-md bg-blue-700 px-5 py-2 text-white disabled:opacity-50"
            >
                {isPending
                    ? "Saving..."
                    : meeting
                        ? "Update Meeting"
                        : "Create Meeting"}
            </button>
        </form>
    );
}
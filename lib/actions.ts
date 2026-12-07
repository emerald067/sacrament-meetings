"use server";

import { auth } from "@/auth";
import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import {
    createMeeting as insertMeeting,
    updateMeeting as editMeeting,
    deleteMeeting as removeMeeting,
} from "./meetings-db";

import type { MeetingType, SacramentMeeting } from "./types";

export type State = {
    message?: string;
    errors?: {
        [key: string]: string[];
    };
};


async function requireAdmin() {
  const session = await auth();

  if (!session?.user) {
    throw new Error("You must sign in to manage meetings.");
  }
}

const MeetingFormSchema = z.object({
    date: z.string().refine(
        (value) => {
            const date = new Date(`${value}T00:00:00`);

            return (
                !Number.isNaN(date.getTime()) &&
                date.toISOString().slice(0, 10) === value
            );
        },
        "Please enter a valid meeting date.",
    ),

    meetingType: z.enum([
        "testimony",
        "regular",
        "stake",
        "general",
    ]),
    presiding: z.string().min(2, "Presiding name is required."),
    conducting: z.string().min(2, "Conducting name is required."),
    announcements: z.string(),
    openingHymnNumber: z.coerce.number().int().positive(),
    openingHymnTitle: z.string().min(1, "Opening hymn is required."),
    openingPrayer: z.string().min(2, "Opening prayer is required."),
    sacramentHymnNumber: z.coerce.number().int().positive(),
    sacramentHymnTitle: z.string().min(1, "Sacrament hymn is required."),
    speakers: z.string().min(1, "At least one speaker is required."),
    wardBusiness: z.string(),
    stakeBusiness: z.boolean(),
    closingHymnNumber: z.coerce.number().int().positive(),
    closingHymnTitle: z.string().min(1, "Closing hymn is required."),
    closingPrayer: z.string().min(2, "Closing prayer is required."),
});

function getFormData(formData: FormData) {
    return {
        date: formData.get("date"),
        meetingType: formData.get("meetingType"),
        presiding: formData.get("presiding"),
        conducting: formData.get("conducting"),
        announcements: formData.get("announcements") ?? "",
        openingHymnNumber: formData.get("openingHymnNumber"),
        openingHymnTitle: formData.get("openingHymnTitle"),
        openingPrayer: formData.get("openingPrayer"),
        sacramentHymnNumber: formData.get("sacramentHymnNumber"),
        sacramentHymnTitle: formData.get("sacramentHymnTitle"),
        speakers: formData.get("speakers"),
        wardBusiness: formData.get("wardBusiness") ?? "",
        stakeBusiness: formData.get("stakeBusiness") === "on",
        closingHymnNumber: formData.get("closingHymnNumber"),
        closingHymnTitle: formData.get("closingHymnTitle"),
        closingPrayer: formData.get("closingPrayer"),
    };
}

function convertFormData(
    data: z.infer<typeof MeetingFormSchema>,
): Omit<SacramentMeeting, "id"> {
    const speakers = data.speakers
        .split("\n")
        .filter((line) => line.trim())
        .map((line) => {
            const [name, topic] = line.split("|").map((value) => value.trim());

            return {
                name,
                topic: topic || "To be announced",
                type: "speaker" as const,
            };
        });

    return {
        date: data.date,
        meetingType: data.meetingType as MeetingType,
        presiding: data.presiding,
        conducting: data.conducting,
        announcements: data.announcements
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
        openingHymn: {
            number: data.openingHymnNumber,
            title: data.openingHymnTitle,
        },
        openingPrayer: data.openingPrayer,
        sacramentHymn: {
            number: data.sacramentHymnNumber,
            title: data.sacramentHymnTitle,
        },
        speakers,
        wardBusiness: data.wardBusiness
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean)
            .map((description) => ({ description })),
        stakeBusiness: data.stakeBusiness,
        closingHymn: {
            number: data.closingHymnNumber,
            title: data.closingHymnTitle,
        },
        closingPrayer: data.closingPrayer,
    };
}

export async function createMeeting(
    _prevState: State,
    formData: FormData,
): Promise<State> {
    await requireAdmin();
    const validated = MeetingFormSchema.safeParse(getFormData(formData));

    if (!validated.success) {
        return {
            message: "Please correct the errors below.",
            errors: validated.error.flatten().fieldErrors,
        };
    }

    try {
        await insertMeeting(convertFormData(validated.data));
    } catch (error) {
        console.error("Create meeting failed:", error);
        throw new Error("Unable to create the meeting. Please try again.");
    }

    revalidatePath("/meetings");
    redirect("/meetings");
}

export async function updateMeeting(
    id: number,
    _prevState: State,
    formData: FormData,
): Promise<State> {
    await requireAdmin();
    const validated = MeetingFormSchema.safeParse(getFormData(formData));

    if (!validated.success) {
        return {
            message: "Please correct the errors below.",
            errors: validated.error.flatten().fieldErrors,
        };
    }

    try {
        await editMeeting(id, convertFormData(validated.data));
    } catch (error) {
        console.error("Update meeting failed:", error);
        throw new Error("Unable to update the meeting. Please try again.");
    }

    revalidatePath("/meetings");
    revalidatePath(`/meetings/${id}`);
    redirect("/meetings");
}

export async function deleteMeeting(formData: FormData): Promise<void> {
    await requireAdmin();
    const id = Number(formData.get("id"));

    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Invalid meeting ID.");
    }

    try {
        await removeMeeting(id);
    } catch (error) {
        console.error("Delete meeting failed:", error);
        throw new Error("Unable to delete the meeting. Please try again.");
    }

    revalidatePath("/meetings");
    redirect("/meetings");
}
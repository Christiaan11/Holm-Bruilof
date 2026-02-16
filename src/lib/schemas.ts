import { z } from "zod";

// Attendance type per guest
export const attendanceStatus = z.enum([
  "pending",        // Not yet responded
  "seremonie",      // Service only
  "alles",          // Service + reception
  "nie",            // Not attending
]);

export type AttendanceStatus = z.infer<typeof attendanceStatus>;

// A single guest within an invitation
export const guestSchema = z.object({
  name: z.string().min(1, "Naam is verpligtend"),
  status: attendanceStatus,
});

export type Guest = z.infer<typeof guestSchema>;

// Invitation document in Firestore
export interface InvitationDocument {
  id: string;
  code: string;
  familyName: string;
  guests: Guest[];
  children: number;
  rsvpCompleted: boolean;
  createdAt: Date;
}

// Schema for looking up an invitation by code
export const codeSearchSchema = z.object({
  code: z.string().min(1, "Voer asseblief jou uitnodigingskode in"),
});

export type CodeSearchData = z.infer<typeof codeSearchSchema>;

// Schema for submitting the RSVP (guest statuses + children)
export const rsvpSubmitSchema = z.object({
  code: z.string().min(1),
  guests: z.array(guestSchema),
  children: z.number().min(0, "Kan nie negatief wees nie"),
});

export type RsvpSubmitData = z.infer<typeof rsvpSubmitSchema>;

// Schema for admin creating a new invitation
export const createInvitationSchema = z.object({
  familyName: z.string().min(1, "Familienaam is verpligtend"),
  guestNames: z.string().min(1, "Ten minste een gas is verpligtend"),
});

export type CreateInvitationData = z.infer<typeof createInvitationSchema>;

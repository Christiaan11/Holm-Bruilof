"use server";

import { getDb } from "@/lib/firebase-admin";
import {
  rsvpSubmitSchema,
  type RsvpSubmitData,
  type InvitationDocument,
  type Guest,
} from "@/lib/schemas";
import { sendNotificationEmail } from "./email";

function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function createInvitation(
  familyName: string,
  guestNames: string[]
): Promise<{ success: boolean; code?: string; error?: string }> {
  try {
    let code = generateCode();
    // Ensure unique code
    let existing = await getDb()
      .collection("invitations")
      .where("code", "==", code)
      .get();
    while (!existing.empty) {
      code = generateCode();
      existing = await getDb()
        .collection("invitations")
        .where("code", "==", code)
        .get();
    }

    const guests: Guest[] = guestNames.map((name) => ({
      name: name.trim(),
      status: "pending" as const,
    }));

    const docRef = getDb().collection("invitations").doc();
    await docRef.set({
      id: docRef.id,
      code,
      familyName,
      guests,
      children: 0,
      rsvpCompleted: false,
      createdAt: new Date(),
    });

    return { success: true, code };
  } catch (error) {
    console.error("Kon nie uitnodiging skep nie:", error);
    return { success: false, error: "Iets het fout gegaan." };
  }
}

export async function lookupInvitation(
  code: string
): Promise<{ success: boolean; data?: InvitationDocument; error?: string }> {
  try {
    const snapshot = await getDb()
      .collection("invitations")
      .where("code", "==", code.toUpperCase().trim())
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { success: false, error: "Ongeldige kode. Probeer asseblief weer." };
    }

    const doc = snapshot.docs[0];
    const data = doc.data();
    return {
      success: true,
      data: {
        ...data,
        createdAt: data.createdAt?.toDate?.() ?? new Date(data.createdAt),
      } as InvitationDocument,
    };
  } catch (error) {
    console.error("Uitnodiging soek het gefaal:", error);
    return { success: false, error: "Iets het fout gegaan. Probeer asseblief weer." };
  }
}

export async function submitRsvp(data: RsvpSubmitData) {
  const parsed = rsvpSubmitSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: "Ongeldige data. Kontroleer asseblief die vorm." };
  }

  try {
    const snapshot = await getDb()
      .collection("invitations")
      .where("code", "==", parsed.data.code.toUpperCase().trim())
      .limit(1)
      .get();

    if (snapshot.empty) {
      return { success: false, error: "Ongeldige kode." };
    }

    const doc = snapshot.docs[0];

    await doc.ref.update({
      guests: parsed.data.guests,
      children: parsed.data.children,
      rsvpCompleted: true,
    });

    // Send notification email to couple
    try {
      const invitation = doc.data() as InvitationDocument;
      await sendNotificationEmail(invitation.familyName, parsed.data.guests, parsed.data.children);
    } catch (emailError) {
      console.error("E-pos stuur het gefaal:", emailError);
    }

    return { success: true };
  } catch (error) {
    console.error("RSVP stoor het gefaal:", error);
    return { success: false, error: "Iets het fout gegaan. Probeer asseblief weer." };
  }
}

export async function getAllInvitations(): Promise<InvitationDocument[]> {
  try {
    const snapshot = await getDb()
      .collection("invitations")
      .orderBy("createdAt", "desc")
      .get();

    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        createdAt: data.createdAt?.toDate?.() ?? new Date(data.createdAt),
      } as InvitationDocument;
    });
  } catch (error) {
    console.error("Kon nie uitnodigings laai nie:", error);
    return [];
  }
}

export async function deleteInvitation(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await getDb().collection("invitations").doc(id).delete();
    return { success: true };
  } catch (error) {
    console.error("Kon nie uitnodiging verwyder nie:", error);
    return { success: false, error: "Iets het fout gegaan." };
  }
}

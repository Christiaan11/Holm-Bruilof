"use server";

import nodemailer from "nodemailer";
import type { Guest } from "@/lib/schemas";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const COUPLE_EMAILS = [
  "christiaanholm20@gmail.com",
  "deone.prinsloo1@gmail.com",
];

const STATUS_LABELS: Record<string, string> = {
  alles: "Seremonie + Onthaal",
  seremonie: "Slegs Seremonie",
  nie: "Woon nie by nie",
  pending: "Nog nie geantwoord",
};

export async function sendNotificationEmail(
  familyName: string,
  guests: Guest[],
  children: number
) {
  const guestLines = guests
    .map((g) => `  - ${g.name}: ${STATUS_LABELS[g.status] ?? g.status}`)
    .join("\n");

  const body = `Nuwe RSVP ontvang!

Familie: ${familyName}
Gaste:
${guestLines}
Kinders: ${children}
`;

  await transporter.sendMail({
    from: `"Troue RSVP" <${process.env.EMAIL_USER}>`,
    to: COUPLE_EMAILS.join(", "),
    subject: `RSVP: ${familyName}`,
    text: body,
  });
}

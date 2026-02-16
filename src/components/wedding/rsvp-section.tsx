"use client";

import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RsvpCodeEntry } from "./rsvp-code-entry";
import { RsvpForm } from "./rsvp-form";
import type { InvitationDocument } from "@/lib/schemas";

export function RsvpSection() {
  const [invitation, setInvitation] = useState<InvitationDocument | null>(null);

  return (
    <section id="rsvp" className="px-4 py-24">
      <div className="mx-auto max-w-2xl">
        <div className="mb-16 text-center">
          <p className="text-sm font-light uppercase tracking-[0.3em] text-sage">
            Antwoord asseblief
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light tracking-wide text-foreground md:text-5xl">
            RSVP
          </h2>
          <Separator className="mx-auto mt-6 w-16 bg-gold/40" />
          <p className="mt-4 text-muted-foreground">
            Gebruik jou unieke uitnodigingskode om te RSVP.
          </p>
        </div>

        <Card className="border-sage/10 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-serif text-lg font-light">
              {invitation
                ? `Welkom, ${invitation.familyName}!`
                : "Voer jou kode in"}
            </CardTitle>
            <CardDescription>
              {invitation
                ? "Dui asseblief aan wie sal bywoon en waarvoor."
                : "Jy het 'n unieke kode op jou uitnodiging ontvang."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!invitation ? (
              <RsvpCodeEntry onFound={setInvitation} />
            ) : (
              <RsvpForm
                invitation={invitation}
                onBack={() => setInvitation(null)}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

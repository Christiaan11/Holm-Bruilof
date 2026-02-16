"use client";

import { useState, useTransition } from "react";
import { ArrowLeft, Check, Church, Loader2, PartyPopper, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { InvitationDocument, AttendanceStatus, Guest } from "@/lib/schemas";
import { submitRsvp } from "@/app/actions/rsvp";

interface RsvpFormProps {
  invitation: InvitationDocument;
  onBack: () => void;
}

export function RsvpForm({ invitation, onBack }: RsvpFormProps) {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [guests, setGuests] = useState<Guest[]>(invitation.guests);
  const [children, setChildren] = useState(invitation.children);

  const updateGuestStatus = (index: number, status: AttendanceStatus) => {
    setGuests((prev) =>
      prev.map((g, i) => (i === index ? { ...g, status } : g))
    );
  };

  const allAnswered = guests.every((g) => g.status !== "pending");

  const handleSubmit = () => {
    if (!allAnswered) {
      toast.error("Kies asseblief 'n opsie vir elke gas.");
      return;
    }

    startTransition(async () => {
      const res = await submitRsvp({
        code: invitation.code,
        guests,
        children,
      });
      if (res.success) {
        setSubmitted(true);
        toast.success("Dankie! Julle RSVP is suksesvol gestuur.");
      } else {
        toast.error(res.error || "Iets het fout gegaan.");
      }
    });
  };

  if (submitted) {
    return (
      <div className="space-y-4 py-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
          <Check className="h-8 w-8 text-sage" />
        </div>
        <h3 className="font-serif text-2xl font-light text-foreground">
          Baie dankie!
        </h3>
        <p className="text-muted-foreground">
          Julle RSVP is suksesvol ontvang.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {invitation.rsvpCompleted && (
        <div className="rounded-lg border border-gold/30 bg-gold/5 p-3 text-center text-sm text-gold-foreground">
          Hierdie uitnodiging is reeds beantwoord. Jy kan dit weer opdateer.
        </div>
      )}

      <div className="space-y-4">
        {guests.map((guest, index) => (
          <div
            key={index}
            className="rounded-lg border border-sage/10 bg-background/50 p-4"
          >
            <p className="mb-3 font-serif text-lg font-medium text-foreground">
              {guest.name}
            </p>
            <RadioGroup
              value={guest.status}
              onValueChange={(val) =>
                updateGuestStatus(index, val as AttendanceStatus)
              }
              className="grid gap-2 sm:grid-cols-3"
            >
              <div className="flex items-center space-x-2 rounded-md border border-sage/10 p-2 transition-colors has-[[data-state=checked]]:border-sage/40 has-[[data-state=checked]]:bg-sage/5">
                <RadioGroupItem
                  value="alles"
                  id={`guest-${index}-alles`}
                />
                <Label
                  htmlFor={`guest-${index}-alles`}
                  className="flex cursor-pointer items-center gap-1.5 font-normal"
                >
                  <PartyPopper className="h-3.5 w-3.5 text-sage" />
                  Seremonie + Onthaal
                </Label>
              </div>
              <div className="flex items-center space-x-2 rounded-md border border-sage/10 p-2 transition-colors has-[[data-state=checked]]:border-sage/40 has-[[data-state=checked]]:bg-sage/5">
                <RadioGroupItem
                  value="seremonie"
                  id={`guest-${index}-seremonie`}
                />
                <Label
                  htmlFor={`guest-${index}-seremonie`}
                  className="flex cursor-pointer items-center gap-1.5 font-normal"
                >
                  <Church className="h-3.5 w-3.5 text-sage" />
                  Slegs Seremonie
                </Label>
              </div>
              <div className="flex items-center space-x-2 rounded-md border border-sage/10 p-2 transition-colors has-[[data-state=checked]]:border-destructive/40 has-[[data-state=checked]]:bg-destructive/5">
                <RadioGroupItem
                  value="nie"
                  id={`guest-${index}-nie`}
                />
                <Label
                  htmlFor={`guest-${index}-nie`}
                  className="flex cursor-pointer items-center gap-1.5 font-normal"
                >
                  <X className="h-3.5 w-3.5 text-destructive" />
                  Kan nie bywoon
                </Label>
              </div>
            </RadioGroup>
          </div>
        ))}
      </div>

      <Separator className="bg-sage/10" />

      <div className="space-y-2">
        <Label htmlFor="children">Aantal kinders wat saamkom</Label>
        <Input
          id="children"
          type="number"
          min={0}
          value={children}
          onChange={(e) => setChildren(Math.max(0, parseInt(e.target.value) || 0))}
          className="w-32 border-sage/20 bg-background/80"
        />
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="border-sage/20 hover:bg-sage/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Terug
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={isPending || !allAnswered}
          className="flex-1 bg-sage text-sage-foreground hover:bg-sage/90"
          size="lg"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Besig om te stuur...
            </>
          ) : (
            "Bevestig RSVP"
          )}
        </Button>
      </div>
    </div>
  );
}

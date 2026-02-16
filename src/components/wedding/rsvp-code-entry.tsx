"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  codeSearchSchema,
  type CodeSearchData,
  type InvitationDocument,
} from "@/lib/schemas";
import { lookupInvitation } from "@/app/actions/rsvp";

interface RsvpCodeEntryProps {
  onFound: (invitation: InvitationDocument) => void;
}

export function RsvpCodeEntry({ onFound }: RsvpCodeEntryProps) {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CodeSearchData>({
    resolver: zodResolver(codeSearchSchema),
  });

  const onSubmit = (data: CodeSearchData) => {
    startTransition(async () => {
      const res = await lookupInvitation(data.code);
      if (res.success && res.data) {
        onFound(res.data);
      } else {
        toast.error(res.error || "Ongeldige kode.");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="code">Uitnodigingskode</Label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <KeyRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="code"
              placeholder="bv. ABC123"
              {...register("code")}
              className="border-sage/20 bg-background/80 pl-10 uppercase tracking-widest"
            />
          </div>
          <Button
            type="submit"
            disabled={isPending}
            className="bg-sage text-sage-foreground hover:bg-sage/90"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Soek"
            )}
          </Button>
        </div>
        {errors.code && (
          <p className="text-sm text-destructive">{errors.code.message}</p>
        )}
      </div>
    </form>
  );
}

"use client";

import { Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="px-4 py-16">
      <Separator className="mx-auto mb-12 w-24 bg-sage/20" />
      <div className="flex flex-col items-center gap-4 text-center">
        <Heart className="h-5 w-5 fill-gold/40 text-gold/60" />
        <p className="font-serif text-2xl font-light tracking-wide text-foreground">
          Christiaan & Deoné
        </p>
        <p className="text-sm tracking-widest text-muted-foreground">
          18 . 04 . 2026
        </p>
        <p className="mt-4 text-xs text-muted-foreground/60">
          Gemaak met liefde
        </p>
      </div>
    </footer>
  );
}

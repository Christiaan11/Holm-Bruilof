"use client";

import { Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sage/5 via-transparent to-transparent" />

      <div className="relative z-10 space-y-8">
        <p className="text-sm font-light uppercase tracking-[0.4em] text-muted-foreground">
          Ons gaan trou
        </p>

        <div className="space-y-4">
          <h1 className="font-serif text-5xl font-light tracking-wide text-foreground md:text-7xl lg:text-8xl">
            Christiaan
          </h1>
          <div className="flex items-center justify-center gap-4">
            <Separator className="w-16 bg-gold/40" />
            <Heart className="h-5 w-5 fill-gold/60 text-gold" />
            <Separator className="w-16 bg-gold/40" />
          </div>
          <h1 className="font-serif text-5xl font-light tracking-wide text-foreground md:text-7xl lg:text-8xl">
            Deoné
          </h1>
        </div>

        <div className="space-y-2">
          <Separator className="mx-auto w-24 bg-sage/30" />
          <p className="text-2xl font-light tracking-[0.3em] text-sage md:text-3xl">
            18 . 04 . 2026
          </p>
          <Separator className="mx-auto w-24 bg-sage/30" />
        </div>

        <p className="text-sm font-light tracking-widest text-muted-foreground">
          Greenleaves, Hartbeespoort
        </p>
      </div>

      <div className="absolute bottom-8 animate-bounce">
        <div className="h-8 w-[1px] bg-sage/40" />
      </div>
    </section>
  );
}

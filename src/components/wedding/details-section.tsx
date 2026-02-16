"use client";

import {
  Calendar,
  Clock,
  MapPin,
  Shirt,
  Gift,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const details = [
  {
    icon: Calendar,
    title: "Datum",
    content: "18 April 2026",
    subtitle: "Saterdag",
  },
  {
    icon: Clock,
    title: "Tyd",
    content: "14:00",
    subtitle: "Seremonie begin stiptelik",
  },
  {
    icon: MapPin,
    title: "Plek",
    content: "Greenleaves",
    subtitle: "Hartbeespoort",
  },
  {
    icon: Shirt,
    title: "Kleredrag",
    content: "Semi-formeel",
    subtitle: "",
  },
  {
    icon: Gift,
    title: "Geskenke",
    content: "Julle teenwoordigheid is die grootste geskenk",
    subtitle: "Indien jy iets wil bydra, sal 'n kontantgeskenk waardeer word",
  },
];

export function DetailsSection() {
  return (
    <section id="besonderhede" className="px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <p className="text-sm font-light uppercase tracking-[0.3em] text-sage">
            Die besonderhede
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light tracking-wide text-foreground md:text-5xl">
            Wanneer & Waar
          </h2>
          <Separator className="mx-auto mt-6 w-16 bg-gold/40" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((detail) => (
            <Card
              key={detail.title}
              className="border-sage/10 bg-card/50 backdrop-blur-sm transition-all hover:border-sage/20 hover:shadow-lg"
            >
              <CardHeader className="items-center pb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage/10">
                  <detail.icon className="h-5 w-5 text-sage" />
                </div>
                <CardTitle className="text-sm font-light uppercase tracking-[0.2em] text-muted-foreground">
                  {detail.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-serif text-lg font-medium text-foreground">
                  {detail.content}
                </p>
                {detail.subtitle && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {detail.subtitle}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

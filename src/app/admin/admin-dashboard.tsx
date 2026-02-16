"use client";

import { useState, useTransition } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Baby,
  Plus,
  Trash2,
  Copy,
  RefreshCw,
  Church,
  PartyPopper,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import type { InvitationDocument, Guest } from "@/lib/schemas";
import { createInvitation, deleteInvitation } from "@/app/actions/rsvp";

interface AdminDashboardProps {
  invitations: InvitationDocument[];
  onRefresh: () => void;
}

const STATUS_LABELS: Record<string, string> = {
  alles: "Seremonie + Onthaal",
  seremonie: "Slegs Seremonie",
  nie: "Woon nie by",
  pending: "Wag",
};

const STATUS_COLORS: Record<string, string> = {
  alles: "bg-sage text-sage-foreground",
  seremonie: "bg-gold/20 text-gold-foreground",
  nie: "",
  pending: "",
};

function countByStatus(invitations: InvitationDocument[], status: string): number {
  return invitations.reduce(
    (sum, inv) => sum + inv.guests.filter((g) => g.status === status).length,
    0
  );
}

export function AdminDashboard({ invitations, onRefresh }: AdminDashboardProps) {
  const [isPending, startTransition] = useTransition();
  const [familyName, setFamilyName] = useState("");
  const [guestNamesRaw, setGuestNamesRaw] = useState("");

  const totalGuests = invitations.reduce((s, i) => s + i.guests.length, 0);
  const attendingAll = countByStatus(invitations, "alles");
  const attendingService = countByStatus(invitations, "seremonie");
  const notAttending = countByStatus(invitations, "nie");
  const pending = countByStatus(invitations, "pending");
  const totalChildren = invitations.reduce((s, i) => s + i.children, 0);
  const responded = invitations.filter((i) => i.rsvpCompleted).length;

  const stats = [
    { icon: Users, label: "Totale Gaste", value: totalGuests, subtitle: `${responded}/${invitations.length} kodes beantwoord` },
    { icon: PartyPopper, label: "Seremonie + Onthaal", value: attendingAll },
    { icon: Church, label: "Slegs Seremonie", value: attendingService },
    { icon: UserX, label: "Nie Bywoon", value: notAttending, subtitle: `${pending} wag nog` },
    { icon: Baby, label: "Kinders", value: totalChildren },
    { icon: UserCheck, label: "Totale Koppe (Onthaal)", value: attendingAll + totalChildren, subtitle: `+ ${attendingService} slegs seremonie` },
  ];

  const handleCreate = () => {
    if (!familyName.trim() || !guestNamesRaw.trim()) {
      toast.error("Vul asseblief beide velde in.");
      return;
    }

    const names = guestNamesRaw
      .split("\n")
      .map((n) => n.trim())
      .filter(Boolean);

    if (names.length === 0) {
      toast.error("Voeg ten minste een gasnaam by.");
      return;
    }

    startTransition(async () => {
      const res = await createInvitation(familyName.trim(), names);
      if (res.success) {
        toast.success(`Uitnodiging geskep! Kode: ${res.code}`);
        setFamilyName("");
        setGuestNamesRaw("");
        onRefresh();
      } else {
        toast.error(res.error || "Kon nie uitnodiging skep nie.");
      }
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Is jy seker jy wil die uitnodiging vir "${name}" verwyder?`)) return;

    startTransition(async () => {
      const res = await deleteInvitation(id);
      if (res.success) {
        toast.success("Uitnodiging verwyder.");
        onRefresh();
      } else {
        toast.error(res.error || "Kon nie verwyder nie.");
      }
    });
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`Kode "${code}" gekopieer!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl font-light tracking-wide text-foreground">
              Admin Paneelbord
            </h1>
            <p className="mt-1 text-muted-foreground">
              Christiaan & Deoné — Troue Uitnodigings
            </p>
          </div>
          <Button variant="outline" onClick={onRefresh} className="border-sage/20">
            <RefreshCw className="mr-2 h-4 w-4" />
            Herlaai
          </Button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-sage/10">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-sage" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-light">{stat.value}</div>
                {stat.subtitle && (
                  <p className="mt-1 text-xs text-muted-foreground">{stat.subtitle}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Invitation */}
        <Card className="mb-8 border-sage/10">
          <CardHeader>
            <CardTitle className="font-serif text-lg font-light">
              Nuwe Uitnodiging Skep
            </CardTitle>
            <CardDescription>
              Voeg &apos;n familienaam en gaslys by. Elke gas op &apos;n nuwe reël.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="familyName">Familienaam / Groepnaam</Label>
                <Input
                  id="familyName"
                  placeholder="bv. Van der Merwe"
                  value={familyName}
                  onChange={(e) => setFamilyName(e.target.value)}
                  className="border-sage/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="guestNames">
                  Gasname (een per reël)
                </Label>
                <Textarea
                  id="guestNames"
                  placeholder={"Jan van der Merwe\nSarie van der Merwe\nPiet van der Merwe"}
                  value={guestNamesRaw}
                  onChange={(e) => setGuestNamesRaw(e.target.value)}
                  className="border-sage/20"
                  rows={4}
                />
              </div>
            </div>
            <Button
              onClick={handleCreate}
              disabled={isPending}
              className="mt-4 bg-sage text-sage-foreground hover:bg-sage/90"
            >
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Plus className="mr-2 h-4 w-4" />
              )}
              Skep Uitnodiging
            </Button>
          </CardContent>
        </Card>

        <Separator className="mb-8 bg-sage/10" />

        {/* Invitations Table */}
        <Card className="border-sage/10">
          <CardHeader>
            <CardTitle className="font-serif text-lg font-light">
              Alle Uitnodigings ({invitations.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {invitations.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                Geen uitnodigings geskep nog nie.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Kode</TableHead>
                      <TableHead>Familie</TableHead>
                      <TableHead>Gaste</TableHead>
                      <TableHead>Kinders</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Datum</TableHead>
                      <TableHead className="w-[80px]" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invitations.map((inv) => (
                      <TableRow key={inv.id}>
                        <TableCell>
                          <button
                            onClick={() => copyCode(inv.code)}
                            className="flex items-center gap-1.5 font-mono text-sm tracking-widest text-foreground hover:text-sage"
                            title="Klik om te kopieer"
                          >
                            {inv.code}
                            <Copy className="h-3 w-3" />
                          </button>
                        </TableCell>
                        <TableCell className="font-medium">
                          {inv.familyName}
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {inv.guests.map((g: Guest, i: number) => (
                              <div key={i} className="flex items-center gap-2 text-sm">
                                <span>{g.name}</span>
                                <Badge
                                  variant={g.status === "pending" || g.status === "nie" ? "secondary" : "default"}
                                  className={STATUS_COLORS[g.status] ?? ""}
                                >
                                  {STATUS_LABELS[g.status] ?? g.status}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>{inv.children}</TableCell>
                        <TableCell>
                          <Badge
                            variant={inv.rsvpCompleted ? "default" : "secondary"}
                            className={inv.rsvpCompleted ? "bg-sage text-sage-foreground" : ""}
                          >
                            {inv.rsvpCompleted ? "Beantwoord" : "Wag"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(inv.createdAt).toLocaleDateString("af-ZA")}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(inv.id, inv.familyName)}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

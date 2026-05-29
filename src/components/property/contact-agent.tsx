"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import {
  Calendar,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

interface Props {
  propertyId: string;
  propertyTitle: string;
  agentName?: string | null;
  agentEmail?: string | null;
  agentPhone?: string | null;
}

export function ContactAgent({
  propertyId,
  propertyTitle,
  agentName,
  agentEmail,
  agentPhone,
}: Props) {
  const { isSignedIn, user } = useUser();
  const [tab, setTab] = React.useState("inquire");

  const [name, setName] = React.useState(user?.fullName ?? "");
  const [email, setEmail] = React.useState(
    user?.primaryEmailAddress?.emailAddress ?? "",
  );
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState(
    `Hi, I'm interested in "${propertyTitle}". Please share more details.`,
  );

  const [visitDate, setVisitDate] = React.useState("");
  const [visitTime, setVisitTime] = React.useState("11:00");
  const [notes, setNotes] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      if (!name) setName(user.fullName ?? "");
      if (!email)
        setEmail(user.primaryEmailAddress?.emailAddress ?? "");
    }
  }, [user, name, email]);

  const submitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      toast.error("Please sign in to send an inquiry");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId,
          name,
          email,
          phone,
          message,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error ?? "Could not send inquiry");
        return;
      }
      toast.success("Inquiry sent! The agent will reach out shortly.");
      setMessage(`Hi, I'm interested in "${propertyTitle}". Please share more details.`);
    } finally {
      setSubmitting(false);
    }
  };

  const submitVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      toast.error("Please sign in to schedule a visit");
      return;
    }
    if (!visitDate) {
      toast.error("Please select a date");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId,
          name,
          email,
          phone,
          visitDate,
          visitTime,
          notes,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error ?? "Could not schedule visit");
        return;
      }
      toast.success("Visit scheduled! You'll receive a confirmation email.");
      setNotes("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-border/60 bg-card overflow-hidden"
    >
      {/* Agent header */}
      <div className="p-6 border-b border-border/60 bg-gradient-to-br from-card to-muted/30">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-300 flex items-center justify-center text-black font-bold">
            {(agentName ?? "I N")
              .split(" ")
              .map((s) => s[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-medium">
              <ShieldCheck className="h-3 w-3" />
              Verified Agent
            </div>
            <div className="font-semibold">{agentName ?? "InfyNest Concierge"}</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {agentPhone && (
            <a
              href={`tel:${agentPhone}`}
              className="inline-flex items-center justify-center gap-2 h-10 rounded-lg border border-border bg-background hover:bg-accent text-sm font-medium transition-colors"
            >
              <Phone className="h-4 w-4 text-gold-500" />
              Call
            </a>
          )}
          {agentEmail && (
            <a
              href={`mailto:${agentEmail}`}
              className="inline-flex items-center justify-center gap-2 h-10 rounded-lg border border-border bg-background hover:bg-accent text-sm font-medium transition-colors"
            >
              <Mail className="h-4 w-4 text-gold-500" />
              Email
            </a>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="p-6">
        {!isSignedIn ? (
          <div className="text-center py-6">
            <p className="text-sm text-muted-foreground mb-4">
              Sign in to send an inquiry or book a visit.
            </p>
            <Button asChild variant="luxury" className="w-full">
              <Link href="/sign-in">Sign in to continue</Link>
            </Button>
          </div>
        ) : (
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="inquire">
                <MessageSquare className="h-3.5 w-3.5" />
                Inquire
              </TabsTrigger>
              <TabsTrigger value="visit">
                <Calendar className="h-3.5 w-3.5" />
                Schedule visit
              </TabsTrigger>
            </TabsList>

            <TabsContent value="inquire">
              <form onSubmit={submitInquiry} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="i-name" className="text-xs">Name</Label>
                    <Input
                      id="i-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="i-phone" className="text-xs">Phone</Label>
                    <Input
                      id="i-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="i-email" className="text-xs">Email</Label>
                  <Input
                    id="i-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="i-msg" className="text-xs">Message</Label>
                  <Textarea
                    id="i-msg"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  variant="luxury"
                  className="w-full"
                  disabled={submitting}
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  Send Inquiry
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="visit">
              <form onSubmit={submitVisit} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="v-date" className="text-xs">Date</Label>
                    <Input
                      id="v-date"
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="v-time" className="text-xs">Time</Label>
                    <Input
                      id="v-time"
                      type="time"
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="v-name" className="text-xs">Name</Label>
                    <Input
                      id="v-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="v-phone" className="text-xs">Phone</Label>
                    <Input
                      id="v-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="v-notes" className="text-xs">Notes (optional)</Label>
                  <Textarea
                    id="v-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="Anything specific you'd like to see..."
                  />
                </div>
                <Button
                  type="submit"
                  variant="luxury"
                  className="w-full"
                  disabled={submitting}
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Calendar className="h-4 w-4" />
                  )}
                  Schedule Visit
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </motion.div>
  );
}

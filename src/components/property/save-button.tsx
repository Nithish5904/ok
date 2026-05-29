"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Heart, Share2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SaveButton({
  propertyId,
  initiallySaved,
}: {
  propertyId: string;
  initiallySaved: boolean;
}) {
  const [saved, setSaved] = React.useState(initiallySaved);
  const [loading, setLoading] = React.useState(false);

  const toggle = async () => {
    setLoading(true);
    const next = !saved;
    setSaved(next);
    try {
      const res = await fetch(`/api/saved/${propertyId}`, {
        method: next ? "POST" : "DELETE",
      });
      if (!res.ok) {
        if (res.status === 401) toast.error("Please sign in to save properties");
        else toast.error("Could not update");
        setSaved(!next);
        return;
      }
      toast.success(next ? "Saved to favorites" : "Removed from favorites");
    } catch {
      setSaved(!next);
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard");
      }
    } catch {
      // user cancelled
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" onClick={share} aria-label="Share">
        <Share2 className="h-4 w-4" />
      </Button>
      <motion.div whileTap={{ scale: 0.95 }}>
        <Button
          variant={saved ? "default" : "outline"}
          onClick={toggle}
          disabled={loading}
          className={cn(saved && "bg-rose-500 hover:bg-rose-600")}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Heart className={cn("h-4 w-4", saved && "fill-current")} />
          )}
          {saved ? "Saved" : "Save"}
        </Button>
      </motion.div>
    </div>
  );
}

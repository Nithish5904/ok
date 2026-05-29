"use client";

import * as React from "react";
import Link from "next/link";
import {
  Building2,
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPrice } from "@/lib/utils";

interface Item {
  id: string;
  slug: string;
  title: string;
  city: string;
  state: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType: string;
  listingType: string;
  status: string;
  isFeatured: boolean;
  isTrending: boolean;
  isVerified: boolean;
  images: string[];
}

const DEFAULT_FORM = {
  title: "",
  description: "",
  price: 0,
  bedrooms: 2,
  bathrooms: 2,
  area: 1000,
  propertyType: "APARTMENT",
  listingType: "SALE",
  city: "",
  state: "",
  address: "",
  parking: 1,
  furnishing: "SEMI_FURNISHED",
  images: "",
  amenities: "",
  isFeatured: false,
  isTrending: false,
  isVerified: true,
  agentName: "",
  agentEmail: "",
  agentPhone: "",
  investmentScore: 75,
  appreciation: 8.5,
  rentalYield: 3.5,
};

export function AdminProperties() {
  const [items, setItems] = React.useState<Item[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState(DEFAULT_FORM);
  const [submitting, setSubmitting] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    params.set("pageSize", "48");
    const res = await fetch(`/api/properties?${params.toString()}`);
    if (res.ok) {
      const json = await res.json();
      setItems(json.items);
    }
    setLoading(false);
  }, [search]);

  React.useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = {
        ...form,
        images: form.images
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        amenities: form.amenities
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error ?? "Could not create");
        return;
      }
      toast.success("Property created");
      setOpen(false);
      setForm(DEFAULT_FORM);
      load();
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this property? This cannot be undone.")) return;
    const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Property deleted");
      setItems((it) => it.filter((i) => i.id !== id));
    } else toast.error("Could not delete");
  };

  const toggleFlag = async (
    id: string,
    field: "isFeatured" | "isTrending" | "isVerified",
    value: boolean,
  ) => {
    const res = await fetch(`/api/properties/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });
    if (res.ok) {
      setItems((it) =>
        it.map((i) => (i.id === id ? { ...i, [field]: value } : i)),
      );
      toast.success("Updated");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search properties..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="luxury">
              <Plus className="h-4 w-4" />
              Add Property
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create new property</DialogTitle>
              <DialogDescription>
                Add a new luxury listing to the catalog.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={create} className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 space-y-1.5">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="price">Price (₹) *</Label>
                <Input
                  id="price"
                  type="number"
                  required
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="area">Area (sqft) *</Label>
                <Input
                  id="area"
                  type="number"
                  required
                  value={form.area}
                  onChange={(e) =>
                    setForm({ ...form, area: Number(e.target.value) })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label>Bedrooms</Label>
                <Input
                  type="number"
                  value={form.bedrooms}
                  onChange={(e) =>
                    setForm({ ...form, bedrooms: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Bathrooms</Label>
                <Input
                  type="number"
                  value={form.bathrooms}
                  onChange={(e) =>
                    setForm({ ...form, bathrooms: Number(e.target.value) })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label>Property type</Label>
                <Select
                  value={form.propertyType}
                  onValueChange={(v) => setForm({ ...form, propertyType: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      "APARTMENT",
                      "VILLA",
                      "HOUSE",
                      "PENTHOUSE",
                      "PLOT",
                      "COMMERCIAL",
                      "OFFICE",
                      "STUDIO",
                    ].map((v) => (
                      <SelectItem key={v} value={v}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Listing type</Label>
                <Select
                  value={form.listingType}
                  onValueChange={(v) => setForm({ ...form, listingType: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SALE">Sale</SelectItem>
                    <SelectItem value="RENT">Rent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>City *</Label>
                <Input
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>State</Label>
                <Input
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label>Address</Label>
                <Input
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label>Image URLs (comma separated)</Label>
                <Textarea
                  rows={2}
                  placeholder="https://..., https://..."
                  value={form.images}
                  onChange={(e) =>
                    setForm({ ...form, images: e.target.value })
                  }
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <Label>Amenities (comma separated)</Label>
                <Input
                  placeholder="Swimming pool, Gym, 24x7 Security"
                  value={form.amenities}
                  onChange={(e) =>
                    setForm({ ...form, amenities: e.target.value })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label>Investment score</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={form.investmentScore}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      investmentScore: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Appreciation %</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={form.appreciation}
                  onChange={(e) =>
                    setForm({ ...form, appreciation: Number(e.target.value) })
                  }
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm({ ...form, isFeatured: e.target.checked })
                    }
                  />
                  Featured
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.isTrending}
                    onChange={(e) =>
                      setForm({ ...form, isTrending: e.target.checked })
                    }
                  />
                  Trending
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.isVerified}
                    onChange={(e) =>
                      setForm({ ...form, isVerified: e.target.checked })
                    }
                  />
                  Verified
                </label>
              </div>

              <div className="sm:col-span-2 flex justify-end gap-2 pt-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="luxury" disabled={submitting}>
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  Create
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-12 text-center">
          <Building2 className="h-10 w-10 mx-auto text-muted-foreground" />
          <p className="mt-2 text-muted-foreground">No properties yet.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/60 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="text-left p-3">Property</th>
                  <th className="text-left p-3">Location</th>
                  <th className="text-right p-3">Price</th>
                  <th className="text-center p-3">Status</th>
                  <th className="text-center p-3">Flags</th>
                  <th className="text-right p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-border/60 hover:bg-muted/30"
                  >
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-14 rounded-lg bg-muted overflow-hidden shrink-0">
                          {item.images[0] && (
                            <img
                              src={item.images[0]}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/properties/${item.slug}`}
                            target="_blank"
                            className="font-medium hover:text-gold-500 inline-flex items-center gap-1"
                          >
                            <span className="truncate max-w-[180px]">{item.title}</span>
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                          <div className="text-xs text-muted-foreground">
                            {item.bedrooms} BHK · {item.area} sqft
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="font-medium">{item.city}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.state}
                      </div>
                    </td>
                    <td className="p-3 text-right font-semibold">
                      {formatPrice(item.price, { compact: true })}
                    </td>
                    <td className="p-3 text-center">
                      <Badge variant="outline" className="capitalize">
                        {item.status.toLowerCase()}
                      </Badge>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() =>
                            toggleFlag(item.id, "isFeatured", !item.isFeatured)
                          }
                          className={`p-1 rounded ${item.isFeatured ? "text-gold-500" : "text-muted-foreground"}`}
                          title="Toggle featured"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            toggleFlag(item.id, "isTrending", !item.isTrending)
                          }
                          className={`p-1 rounded ${item.isTrending ? "text-emerald-500" : "text-muted-foreground"}`}
                          title="Toggle trending"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/properties/${item.slug}`}
                          target="_blank"
                          className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-accent"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          onClick={() => remove(item.id)}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-rose-500/10 text-rose-500"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

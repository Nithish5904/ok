"use client";

import * as React from "react";
import { Loader2, Search, Users } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string | null;
  role: string;
  createdAt: string;
  _count: { savedProperties: number; inquiries: number; visits: number };
}

export function AdminUsers() {
  const [items, setItems] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  const load = React.useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    const res = await fetch(`/api/admin/users?${params.toString()}`);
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

  const updateRole = async (id: string, role: string) => {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    if (res.ok) {
      setItems((it) => it.map((u) => (u.id === id ? { ...u, role } : u)));
      toast.success("Role updated");
    } else toast.error("Failed");
  };

  return (
    <div>
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by email or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-12 text-center">
          <Users className="h-10 w-10 mx-auto text-muted-foreground" />
          <p className="mt-2 text-muted-foreground">No users found.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/60 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="text-left p-3">User</th>
                  <th className="text-center p-3">Saved</th>
                  <th className="text-center p-3">Inquiries</th>
                  <th className="text-center p-3">Visits</th>
                  <th className="text-left p-3">Joined</th>
                  <th className="text-right p-3">Role</th>
                </tr>
              </thead>
              <tbody>
                {items.map((u) => {
                  const name =
                    [u.firstName, u.lastName].filter(Boolean).join(" ") ||
                    u.email;
                  return (
                    <tr
                      key={u.id}
                      className="border-t border-border/60 hover:bg-muted/30"
                    >
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          {u.imageUrl ? (
                            <img
                              src={u.imageUrl}
                              alt={name}
                              className="h-9 w-9 rounded-full object-cover"
                            />
                          ) : (
                            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gold-500 to-gold-300 flex items-center justify-center text-black text-xs font-bold">
                              {name.charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <div className="font-medium">{name}</div>
                            <div className="text-xs text-muted-foreground">
                              {u.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        <Badge variant="secondary">{u._count.savedProperties}</Badge>
                      </td>
                      <td className="p-3 text-center">
                        <Badge variant="secondary">{u._count.inquiries}</Badge>
                      </td>
                      <td className="p-3 text-center">
                        <Badge variant="secondary">{u._count.visits}</Badge>
                      </td>
                      <td className="p-3 text-muted-foreground text-xs">
                        {new Date(u.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="p-3 text-right">
                        <Select
                          value={u.role}
                          onValueChange={(v) => updateRole(u.id, v)}
                        >
                          <SelectTrigger className="w-32 h-8 ml-auto">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USER">User</SelectItem>
                            <SelectItem value="AGENT">Agent</SelectItem>
                            <SelectItem value="ADMIN">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

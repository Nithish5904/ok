"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GlassCard } from "@/components/ui/card";

const COLORS = [
  "#d4961f",
  "#a855f7",
  "#10b981",
  "#3b82f6",
  "#f43f5e",
  "#06b6d4",
  "#f59e0b",
  "#8b5cf6",
];

export function AdminAnalytics({
  byCity,
  byType,
  timeline,
}: {
  byCity: { city: string; count: number }[];
  byType: { name: string; value: number }[];
  timeline: { week: string; count: number }[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Listings over time */}
      <GlassCard className="p-6 lg:col-span-2">
        <div className="mb-4">
          <h3 className="font-display text-xl font-semibold">
            Listings created (last 12 weeks)
          </h3>
          <p className="text-sm text-muted-foreground">
            Weekly velocity of new property listings
          </p>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeline}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
                opacity={0.3}
              />
              <XAxis
                dataKey="week"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 12,
                }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#d4961f"
                strokeWidth={3}
                dot={{ fill: "#d4961f", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* By city */}
      <GlassCard className="p-6">
        <div className="mb-4">
          <h3 className="font-display text-xl font-semibold">By city</h3>
          <p className="text-sm text-muted-foreground">
            Top cities by property count
          </p>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byCity} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
                opacity={0.3}
              />
              <XAxis
                type="number"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis
                type="category"
                dataKey="city"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                width={80}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="count" radius={[0, 8, 8, 0]} fill="#d4961f" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* By type */}
      <GlassCard className="p-6">
        <div className="mb-4">
          <h3 className="font-display text-xl font-semibold">By type</h3>
          <p className="text-sm text-muted-foreground">
            Distribution across property types
          </p>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={byType}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
              >
                {byType.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 12,
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { calculateEMI, formatPrice } from "@/lib/utils";

export function EMICalculator({ price }: { price: number }) {
  const [loanAmount, setLoanAmount] = React.useState(Math.round(price * 0.8));
  const [rate, setRate] = React.useState(8.5);
  const [years, setYears] = React.useState(20);

  const emi = calculateEMI(loanAmount, rate, years);
  const total = emi * years * 12;
  const interest = total - loanAmount;

  const segments = [
    { label: "Principal", value: loanAmount, color: "bg-gold-500" },
    { label: "Interest", value: interest, color: "bg-purple-500" },
  ];

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="h-9 w-9 inline-flex items-center justify-center rounded-xl bg-gold-500/15 text-gold-500">
          <Calculator className="h-4 w-4" />
        </div>
        <h3 className="font-display text-xl font-semibold">EMI Calculator</h3>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Loan Amount</Label>
            <span className="text-sm font-semibold">
              {formatPrice(loanAmount, { compact: true })}
            </span>
          </div>
          <Slider
            min={Math.round(price * 0.1)}
            max={Math.round(price * 0.95)}
            step={100000}
            value={[loanAmount]}
            onValueChange={(v) => setLoanAmount(v[0])}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Interest Rate</Label>
            <span className="text-sm font-semibold">{rate.toFixed(1)}%</span>
          </div>
          <Slider
            min={6}
            max={15}
            step={0.1}
            value={[rate]}
            onValueChange={(v) => setRate(v[0])}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Tenure</Label>
            <span className="text-sm font-semibold">{years} years</span>
          </div>
          <Slider
            min={1}
            max={30}
            step={1}
            value={[years]}
            onValueChange={(v) => setYears(v[0])}
          />
        </div>

        <motion.div
          key={`${loanAmount}-${rate}-${years}`}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-2xl bg-gradient-to-br from-primary/10 via-gold-500/10 to-purple-500/10 p-5 border border-gold-500/20"
        >
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Monthly EMI
          </div>
          <div className="font-display text-3xl font-bold gradient-text">
            {formatPrice(emi)}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-xs text-muted-foreground">Total Interest</div>
              <div className="font-semibold">{formatPrice(interest, { compact: true })}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Total Payable</div>
              <div className="font-semibold">{formatPrice(total, { compact: true })}</div>
            </div>
          </div>

          {/* Visual breakdown */}
          <div className="mt-4">
            <div className="flex h-2 rounded-full overflow-hidden">
              {segments.map((s) => (
                <div
                  key={s.label}
                  className={s.color}
                  style={{ width: `${(s.value / total) * 100}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center gap-4 text-xs">
              {segments.map((s) => (
                <span key={s.label} className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${s.color}`} />
                  {s.label} ({Math.round((s.value / total) * 100)}%)
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

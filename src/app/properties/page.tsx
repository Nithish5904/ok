import { Suspense } from "react";
import { PropertiesExplorer } from "@/components/properties/properties-explorer";

export const metadata = {
  title: "Browse Properties",
  description:
    "Browse premium properties across India with AI-powered insights.",
};

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="container py-12">
          <div className="h-8 w-64 bg-muted animate-pulse rounded" />
        </div>
      }
    >
      <PropertiesExplorer />
    </Suspense>
  );
}

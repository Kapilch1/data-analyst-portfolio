"use client";

import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

export default function GlassCard({
  children,
  className,
  glow = true,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500",
        glow &&
          "hover:border-signal-blue/30 hover:bg-white/[0.05] hover:shadow-glow",
        className
      )}
    >
      {children}
    </div>
  );
}

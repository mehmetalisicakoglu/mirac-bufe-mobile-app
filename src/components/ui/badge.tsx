import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "outline" | "secondary";
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "default" && "bg-zinc-900 text-white",
        variant === "outline" && "border border-zinc-200 bg-white text-zinc-700",
        variant === "secondary" && "bg-zinc-100 text-zinc-700",
        className
      )}
      {...props}
    />
  );
}
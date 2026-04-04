import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "outline" | "solid";
  size?: "sm" | "lg";
};

function Badge({
  className,
  variant = "outline",
  size = "sm",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap border font-medium",
        variant === "outline"
          ? "border-[rgba(132,102,29,0.18)] bg-transparent"
          : "border-transparent bg-[#edebbe] text-[#2e2a14]",
        size === "lg" ? "px-3 py-1 text-sm" : "px-2.5 py-0.5 text-xs",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };

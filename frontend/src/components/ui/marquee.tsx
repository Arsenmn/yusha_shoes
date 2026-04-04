import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  repeat?: number;
  reverse?: boolean;
};

function Marquee({
  children,
  className,
  repeat = 4,
  reverse = false,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "flex overflow-hidden [--duration:40s] [--gap:1rem]",
        className,
      )}
      {...props}
    >
      {Array.from({ length: repeat }).map((_, index) => (
        <div
          aria-hidden={index > 0}
          className={cn(
            "flex min-w-max shrink-0 items-center gap-[var(--gap)] py-1",
            reverse
              ? "animate-[marquee_var(--duration)_linear_infinite_reverse]"
              : "animate-[marquee_var(--duration)_linear_infinite]",
          )}
          key={index}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export { Marquee };

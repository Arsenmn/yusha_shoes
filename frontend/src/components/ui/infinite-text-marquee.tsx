"use client";

import * as React from "react";
import { motion } from "motion/react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type InfiniteTextMarqueeProps = {
  text?: string;
  link?: string;
  speed?: number;
  showTooltip?: boolean;
  tooltipText?: string;
  fontSize?: string;
  textColor?: string;
  hoverColor?: string;
  className?: string;
};

export const InfiniteTextMarquee: React.FC<InfiniteTextMarqueeProps> = ({
  text = "Let's Get Started",
  link,
  speed = 30,
  showTooltip = true,
  tooltipText = "Time to Flex",
  fontSize = "8rem",
  textColor = "",
  hoverColor = "",
  className,
}) => {
  const [cursorPosition, setCursorPosition] = React.useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = React.useState(false);
  const [rotation, setRotation] = React.useState(0);
  const [isMounted, setIsMounted] = React.useState(false);
  const maxRotation = 8;

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  React.useEffect(() => {
    if (!showTooltip) {
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      setCursorPosition({ x: event.clientX, y: event.clientY });

      const midpoint = window.innerWidth / 2;
      const distanceFromMidpoint = Math.abs(event.clientX - midpoint);
      const nextRotation = (distanceFromMidpoint / midpoint) * maxRotation;

      setRotation(event.clientX > midpoint ? nextRotation : -nextRotation);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [showTooltip]);

  const repeatedText = Array(10).fill(text).join(" - ") + " -";
  const resolvedTextColor = isHovered ? hoverColor || textColor : textColor;

  const marqueeText = (
    <span
      className={cn(
        "cursor-pointer py-10 font-bold tracking-tight transition-colors duration-300",
        !textColor && "text-black",
      )}
      style={{
        fontSize,
        color: resolvedTextColor || undefined,
      }}
    >
      {repeatedText}
    </span>
  );

  return (
    <>
      {showTooltip && isMounted
        ? createPortal(
            <div
              className={cn(
                "pointer-events-none fixed z-[99] rounded-3xl bg-primary px-12 py-6 text-nowrap font-bold text-primary-foreground transition-opacity duration-300",
                isHovered ? "opacity-100" : "opacity-0",
              )}
              style={{
                top: `${cursorPosition.y}px`,
                left: `${cursorPosition.x}px`,
                transform: `rotateZ(${rotation}deg) translate(-50%, -140%)`,
              }}
            >
              <p>{tooltipText}</p>
            </div>,
            document.body,
          )
        : null}

      <div className={cn("relative w-full overflow-hidden", className)}>
        <motion.div
          className="flex whitespace-nowrap"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          animate={{
            x: ["0%", "-50%"],
            transition: {
              repeat: Infinity,
              duration: speed,
              ease: "linear",
            },
          }}
        >
          {link ? (
            <>
              <a
                className="shrink-0"
                href={link}
                onMouseMove={(event) =>
                  setCursorPosition({ x: event.clientX, y: event.clientY })
                }
              >
                {marqueeText}
              </a>
              <a
                aria-hidden="true"
                className="shrink-0"
                href={link}
                onMouseMove={(event) =>
                  setCursorPosition({ x: event.clientX, y: event.clientY })
                }
              >
                {marqueeText}
              </a>
            </>
          ) : (
            <>
              <div
                className="shrink-0"
                onMouseMove={(event) =>
                  setCursorPosition({ x: event.clientX, y: event.clientY })
                }
              >
                {marqueeText}
              </div>
              <div
                aria-hidden="true"
                className="shrink-0"
                onMouseMove={(event) =>
                  setCursorPosition({ x: event.clientX, y: event.clientY })
                }
              >
                {marqueeText}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </>
  );
};

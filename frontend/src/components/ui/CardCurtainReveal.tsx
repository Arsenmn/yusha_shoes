"use client";

import * as React from "react";
import { type HTMLMotionProps, type Variants, motion } from "motion/react";

import { cn } from "@/lib/utils";

const curtainVriants: Variants = {
  visible: {
    clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)",
    transition: {
      duration: 0.36,
      ease: [0.25, 1.5, 0.5, 1],
    },
  },

  hidden: {
    clipPath: "polygon(50% 0,50% 0,50% 100%,50% 100%)",
    transition: {
      duration: 0.3,
      ease: [0.25, 1.5, 0.5, 1],
    },
  },
};

const contentVariants: Variants = {
  visible: {
    clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)",
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.36,
      ease: [0.25, 1.5, 0.5, 1],
    },
  },
  hidden: {
    clipPath: "polygon(50% 0,50% 0,50% 100%,50% 100%)",
    y: 36,
    opacity: 0.92,
    transition: {
      duration: 0.3,
      ease: [0.25, 1.5, 0.5, 1],
    },
  },
};

const closedContentVariants: Variants = {
  visible: {
    clipPath: "polygon(50% 0,50% 0,50% 100%,50% 100%)",
    y: -16,
    opacity: 0,
    transition: {
      duration: 0.26,
      ease: [0.25, 1.5, 0.5, 1],
    },
  },
  hidden: {
    clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)",
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.32,
      ease: [0.25, 1.5, 0.5, 1],
    },
  },
};

interface CardCurtainRevealContextValue {
  isOpen: boolean;
}

const CardCurtainRevealContext = React.createContext<
  CardCurtainRevealContextValue | undefined
>(undefined);

function useCardCurtainRevealContext() {
  const context = React.useContext(CardCurtainRevealContext);
  if (!context) {
    throw new Error(
      "useCardCurtainRevealContext must be used within a CardCurtainReveal Component",
    );
  }
  return context;
}

const CardCurtainReveal = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const handleToggle = React.useCallback(() => setIsOpen((current) => !current), []);
  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setIsOpen((current) => !current);
      }
    },
    [],
  );

  return (
    <CardCurtainRevealContext.Provider value={{ isOpen }}>
      <div
        ref={ref}
        className={cn(
          "relative flex cursor-pointer flex-col gap-2 overflow-hidden",
          className,
        )}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        {...props}
      >
        {children}
      </div>
    </CardCurtainRevealContext.Provider>
  );
});
CardCurtainReveal.displayName = "CardCurtainReveal";

const CardCurtainRevealFooter = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div">
>(({ className, ...props }, ref) => {
  const { isOpen } = useCardCurtainRevealContext();

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={curtainVriants}
      animate={isOpen ? "visible" : "hidden"}
      {...props}
    />
  );
});
CardCurtainRevealFooter.displayName = "CardCurtainRevealFooter";

const CardCurtainRevealBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <div ref={ref} className={cn("flex-1 p-6", className)} {...props} />;
});
CardCurtainRevealBody.displayName = "CardCurtainRevealBody";

const CardCurtainRevealTitle = React.forwardRef<
  HTMLHeadingElement,
  HTMLMotionProps<"h2">
>(({ className, ...props }, ref) => {
  const { isOpen } = useCardCurtainRevealContext();

  return (
    <motion.h2
      ref={ref}
      className={className}
      variants={contentVariants}
      animate={isOpen ? "visible" : "hidden"}
      {...props}
    />
  );
});
CardCurtainRevealTitle.displayName = "CardCurtainRevealTitle";

const CardCurtain = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(
  ({ className, ...props }, ref) => {
    const { isOpen } = useCardCurtainRevealContext();

    return (
      <motion.div
        ref={ref}
        className={cn(
          "pointer-events-none absolute inset-0 size-full mix-blend-difference",
          className,
        )}
        variants={curtainVriants}
        animate={isOpen ? "visible" : "hidden"}
        {...props}
      />
    );
  },
);
CardCurtain.displayName = "CardCurtain";

const CardCurtainRevealDescription = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div">
>(({ className, ...props }, ref) => {
  const { isOpen } = useCardCurtainRevealContext();

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={contentVariants}
      animate={isOpen ? "visible" : "hidden"}
      {...props}
    />
  );
});
CardCurtainRevealDescription.displayName = "CardCurtainRevealDescription";

const CardCurtainClosedContent = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div">
>(({ className, ...props }, ref) => {
  const { isOpen } = useCardCurtainRevealContext();

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={closedContentVariants}
      animate={isOpen ? "visible" : "hidden"}
      {...props}
    />
  );
});
CardCurtainClosedContent.displayName = "CardCurtainClosedContent";

export {
  CardCurtainReveal,
  CardCurtainRevealBody,
  CardCurtainRevealFooter,
  CardCurtainRevealDescription,
  CardCurtainClosedContent,
  CardCurtainRevealTitle,
  CardCurtain,
};

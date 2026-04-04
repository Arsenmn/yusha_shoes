import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface MainSliderContextType {
  active: string;
  handleButtonClick: (value: string) => void;
  vertical: boolean;
  animationDuration: number;
  animationKey: number;
}

interface MainSliderProps {
  children: ReactNode;
  duration?: number;
  fastDuration?: number;
  vertical?: boolean;
  activeSlider: string;
  className?: string;
}

interface SliderContentProps {
  children: ReactNode;
  className?: string;
}

interface SliderWrapperProps {
  children: ReactNode;
  value: string;
  className?: string;
}

interface ProgressBarProps {
  children: ReactNode;
  className?: string;
}

interface SliderBtnProps {
  children: ReactNode;
  value: string;
  className?: string;
  progressBarClass?: string;
}

const ProgressSliderContext = createContext<MainSliderContextType | undefined>(
  undefined,
);

export const useMainSliderContext = (): MainSliderContextType => {
  const context = useContext(ProgressSliderContext);

  if (!context) {
    throw new Error(
      "useProgressSliderContext must be used within a ProgressSlider",
    );
  }

  return context;
};

export const ProgressSlider: FC<MainSliderProps> = ({
  children,
  duration = 5000,
  fastDuration = 400,
  vertical = false,
  activeSlider,
  className,
}) => {
  const [active, setActive] = useState<string>(activeSlider);
  const [sliderValues, setSliderValues] = useState<string[]>([]);
  const [isFastForward, setIsFastForward] = useState<boolean>(false);
  const [animationKey, setAnimationKey] = useState<number>(0);
  const timeoutRef = useRef<number | null>(null);
  const targetValue = useRef<string | null>(null);

  useEffect(() => {
    setActive(activeSlider);
    setAnimationKey((value) => value + 1);
  }, [activeSlider]);

  useEffect(() => {
    const contentChild = React.Children.toArray(children).find((child) => {
      const element = child as ReactElement;
      return element.type === SliderContent;
    }) as ReactElement<SliderContentProps> | undefined;

    if (!contentChild) {
      setSliderValues([]);
      return;
    }

    const values = React.Children.toArray(contentChild.props.children)
      .map((child) => (child as ReactElement<SliderWrapperProps>).props.value)
      .filter((value): value is string => Boolean(value));

    setSliderValues(values);
  }, [children]);

  useEffect(() => {
    if (!sliderValues.length) {
      return;
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    const currentDuration = isFastForward ? fastDuration : duration;

    timeoutRef.current = window.setTimeout(() => {
      if (isFastForward && targetValue.current !== null) {
        setActive(targetValue.current);
        targetValue.current = null;
        setIsFastForward(false);
        setAnimationKey((value) => value + 1);
        return;
      }

      const currentIndex = sliderValues.indexOf(active);
      const nextIndex =
        currentIndex === -1 ? 0 : (currentIndex + 1) % sliderValues.length;

      setActive(sliderValues[nextIndex]);
      setAnimationKey((value) => value + 1);
    }, currentDuration);

    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [active, duration, fastDuration, isFastForward, sliderValues]);

  const handleButtonClick = (value: string) => {
    if (value === active) {
      return;
    }

    targetValue.current = value;
    setIsFastForward(true);
    setAnimationKey((currentValue) => currentValue + 1);
  };

  return (
    <ProgressSliderContext.Provider
      value={{
        active,
        handleButtonClick,
        vertical,
        animationDuration: isFastForward ? fastDuration : duration,
        animationKey,
      }}
    >
      <div className={cn("relative", className)}>{children}</div>
    </ProgressSliderContext.Provider>
  );
};

export const SliderContent: FC<SliderContentProps> = ({
  children,
  className,
}) => {
  return <div className={cn(className)}>{children}</div>;
};

export const SliderWrapper: FC<SliderWrapperProps> = ({
  children,
  value,
  className,
}) => {
  const { active } = useMainSliderContext();

  return (
    <AnimatePresence mode="sync">
      {active === value ? (
        <motion.div
          key={value}
          initial={{ opacity: 0.01 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={cn("absolute inset-0", className)}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export const SliderBtnGroup: FC<ProgressBarProps> = ({
  children,
  className,
}) => {
  return <div className={cn(className)}>{children}</div>;
};

export const SliderBtn: FC<SliderBtnProps> = ({
  children,
  value,
  className,
  progressBarClass,
}) => {
  const {
    active,
    handleButtonClick,
    vertical,
    animationDuration,
    animationKey,
  } = useMainSliderContext();

  return (
    <button
      className={cn(
        "relative overflow-hidden text-left transition-[opacity,transform] duration-300",
        active === value ? "opacity-100" : "opacity-60",
        className,
      )}
      onClick={() => handleButtonClick(value)}
      type="button"
    >
      {children}
      <div
        className="absolute inset-0 -z-10 overflow-hidden"
        role="progressbar"
        aria-valuenow={active === value ? 100 : 0}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {active === value ? (
          <span
            key={`${value}-${animationKey}`}
            className={cn(
              "absolute left-0 top-0 will-change-transform",
              vertical
                ? "h-0 w-full origin-top animate-[carousel-fill-height_linear_forwards]"
                : "h-full w-0 origin-left animate-[carousel-fill-width_linear_forwards]",
              progressBarClass,
            )}
            style={{ animationDuration: `${animationDuration}ms` }}
          />
        ) : null}
      </div>
    </button>
  );
};

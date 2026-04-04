"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type SliderProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> & {
  min?: number;
  max?: number;
  step?: number;
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  showTooltip?: boolean;
  tooltipContent?: (value: number) => React.ReactNode;
  orientation?: "horizontal" | "vertical";
};

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      className,
      min = 0,
      max = 100,
      step = 1,
      value,
      defaultValue = [min],
      onValueChange,
      showTooltip = false,
      tooltipContent,
      orientation = "horizontal",
      ...props
    },
    ref,
  ) => {
    const [internalValue, setInternalValue] = React.useState<number[]>(
      value ?? defaultValue,
    );
    const [activeThumb, setActiveThumb] = React.useState<number | null>(null);

    React.useEffect(() => {
      if (value !== undefined) {
        setInternalValue(value);
      }
    }, [value]);

    const values = React.useMemo(() => {
      const nextValues = internalValue.length ? [...internalValue] : [min];

      if (nextValues.length === 1) {
        return [clampValue(nextValues[0], min, max)];
      }

      const start = clampValue(nextValues[0], min, max);
      const end = clampValue(nextValues[1], min, max);

      return start <= end ? [start, end] : [end, start];
    }, [internalValue, max, min]);

    const rangeStart = values[0] ?? min;
    const rangeEnd = values[1] ?? rangeStart;
    const startPercent = getPercent(rangeStart, min, max);
    const endPercent = getPercent(rangeEnd, min, max);

    function emitNextValue(nextValue: number[]) {
      setInternalValue(nextValue);
      onValueChange?.(nextValue);
    }

    function handleSingleChange(nextRawValue: string) {
      emitNextValue([clampValue(Number(nextRawValue), min, max)]);
    }

    function handleRangeChange(index: 0 | 1, nextRawValue: string) {
      const nextValue = clampValue(Number(nextRawValue), min, max);

      if (index === 0) {
        emitNextValue([Math.min(nextValue, rangeEnd), rangeEnd]);
        return;
      }

      emitNextValue([rangeStart, Math.max(nextValue, rangeStart)]);
    }

    const inputClassName = cn(
      "pointer-events-none absolute inset-0 z-20 h-8 w-full appearance-none bg-transparent",
      "[&::-webkit-slider-runnable-track]:h-8 [&::-webkit-slider-runnable-track]:bg-transparent",
      "[&::-moz-range-track]:h-8 [&::-moz-range-track]:bg-transparent [&::-moz-range-track]:border-0",
      "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:mt-[-5px]",
      "[&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none",
      "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2",
      "[&::-webkit-slider-thumb]:border-[#b8923e] [&::-webkit-slider-thumb]:bg-white",
      "[&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:shadow-black/10",
      "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5",
      "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#b8923e]",
      "[&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-sm [&::-moz-range-thumb]:shadow-black/10",
    );

    return (
      <div
        ref={ref}
        aria-orientation={orientation}
        className={cn(
          "relative flex w-full touch-none select-none items-center",
          orientation === "vertical" && "h-full min-h-36 w-8",
          className,
        )}
        {...props}
      >
        <div className="relative h-8 w-full">
          <div className="absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-[rgba(143,110,22,0.12)]" />
          <div
            className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-[#e8cc8a]"
            style={{
              left: `${startPercent}%`,
              width: `${Math.max(endPercent - startPercent, 0)}%`,
            }}
          />

          {values.length > 1 ? (
            <>
              <input
                aria-label="Minimum value"
                className={inputClassName}
                max={max}
                min={min}
                onChange={(event) => handleRangeChange(0, event.target.value)}
                onPointerDown={() => setActiveThumb(0)}
                onPointerUp={() => setActiveThumb(null)}
                step={step}
                type="range"
                value={rangeStart}
              />
              <input
                aria-label="Maximum value"
                className={inputClassName}
                max={max}
                min={min}
                onChange={(event) => handleRangeChange(1, event.target.value)}
                onPointerDown={() => setActiveThumb(1)}
                onPointerUp={() => setActiveThumb(null)}
                step={step}
                type="range"
                value={rangeEnd}
              />
            </>
          ) : (
            <input
              aria-label="Slider value"
              className={inputClassName}
              max={max}
              min={min}
              onChange={(event) => handleSingleChange(event.target.value)}
              onPointerDown={() => setActiveThumb(0)}
              onPointerUp={() => setActiveThumb(null)}
              step={step}
              type="range"
              value={rangeStart}
            />
          )}

          {showTooltip && activeThumb !== null ? (
            <div
              className="pointer-events-none absolute top-0 z-30 -translate-x-1/2 -translate-y-full rounded-lg border border-[rgba(143,110,22,0.14)] bg-white px-2 py-1 text-xs text-[#2c2119] shadow-sm"
              style={{
                left: `${activeThumb === 0 ? startPercent : endPercent}%`,
              }}
            >
              {tooltipContent
                ? tooltipContent(activeThumb === 0 ? rangeStart : rangeEnd)
                : activeThumb === 0
                  ? rangeStart
                  : rangeEnd}
            </div>
          ) : null}
        </div>
      </div>
    );
  },
);

Slider.displayName = "Slider";

function clampValue(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getPercent(value: number, min: number, max: number) {
  if (max === min) {
    return 0;
  }

  return ((value - min) / (max - min)) * 100;
}

export { Slider };

import { useId, useMemo } from "react";
import { useSliderWithInput } from "../hooks/use-slider-with-input";
import { Button } from "../ui/Button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";

type CatalogPriceRangeProps = {
  minPrice: number;
  maxPrice: number;
  value: number[];
  itemCount: number;
  onValueChange: (nextValue: number[]) => void;
};

const TICK_COUNT = 32;

function CatalogPriceRange({
  minPrice,
  maxPrice,
  value,
  itemCount,
  onValueChange,
}: CatalogPriceRangeProps) {
  const id = useId();
  const minValue = Math.floor(minPrice);
  const maxValue = Math.ceil(maxPrice);
  const safeInitialValue = useMemo(
    () => [value[0] ?? minValue, value[1] ?? maxValue],
    [maxValue, minValue, value],
  );

  const {
    sliderValue,
    inputValues,
    validateAndUpdateValue,
    handleInputChange,
    handleSliderChange,
  } = useSliderWithInput({
    minValue,
    maxValue,
    initialValue: safeInitialValue,
    defaultValue: [minValue, maxValue],
  });

  const priceStep = Math.max((maxValue - minValue) / TICK_COUNT, 1);

  const histogramCounts = useMemo(
    () =>
      Array.from({ length: TICK_COUNT }, (_, index) => {
        const rangeMin = minValue + index * priceStep;
        const rangeMax = minValue + (index + 1) * priceStep;
        const overlapsSelection =
          rangeMin <= sliderValue[1] && rangeMax >= sliderValue[0];

        return {
          height: overlapsSelection ? 100 : 48,
          selected: overlapsSelection,
        };
      }),
    [maxValue, minValue, priceStep, sliderValue],
  );

  const handleRangeChange = (nextValue: number[]) => {
    handleSliderChange(nextValue);
    onValueChange(nextValue);
  };

  const commitInputValue = (rawValue: string, index: number) => {
    const parsedValue = Number.parseFloat(rawValue);
    const fallbackValue = sliderValue[index];
    const numericValue = Number.isNaN(parsedValue) ? fallbackValue : parsedValue;
    let clampedValue = Math.min(maxValue, Math.max(minValue, numericValue));

    if (sliderValue.length > 1) {
      if (index === 0) {
        clampedValue = Math.min(clampedValue, sliderValue[1]);
      } else {
        clampedValue = Math.max(clampedValue, sliderValue[0]);
      }
    }

    const nextValue =
      index === 0
        ? [clampedValue, sliderValue[1]]
        : [sliderValue[0], clampedValue];

    validateAndUpdateValue(rawValue, index);
    handleSliderChange(nextValue);
    onValueChange(nextValue);
  };

  const handleBlurCommit = (rawValue: string, index: number) => {
    commitInputValue(rawValue, index);
  };

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#171410]">
        Price
      </h3>
      <div className="space-y-4 border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] p-4">
        <Label className="text-[0.78rem] uppercase tracking-[0.16em] text-[#8f6e16]">
          Price range
        </Label>

        <div className="space-y-3">
          <div className="flex h-12 w-full items-end gap-px px-1" aria-hidden="true">
            {histogramCounts.map((item, index) => (
              <div
                className="flex flex-1 justify-center"
                key={index}
                style={{ height: `${item.height}%` }}
              >
                <span
                  className={
                    item.selected
                      ? "h-full w-full bg-[#d9bf7a]"
                      : "h-full w-full bg-[rgba(143,110,22,0.16)]"
                  }
                />
              </div>
            ))}
          </div>

          <Slider
            aria-label="Price range"
            className="px-1 [&_[data-slot=slider-thumb]]:border-[#8f6e16]"
            max={maxValue}
            min={minValue}
            onValueChange={handleRangeChange}
            showTooltip
            tooltipContent={(nextValue) => `$${nextValue}`}
            value={sliderValue}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <Label htmlFor={`${id}-min`}>Min price</Label>
            <div className="relative">
              <Input
                aria-label="Enter minimum price"
                className="peer w-full border-[rgba(143,110,22,0.14)] bg-white/80 ps-6 text-[#2c2119]"
                id={`${id}-min`}
                inputMode="decimal"
                onBlur={() => handleBlurCommit(inputValues[0], 0)}
                onChange={(event) => handleInputChange(event, 0)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleBlurCommit(inputValues[0], 0);
                  }
                }}
                type="text"
                value={inputValues[0]}
              />
              <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-sm text-[rgba(40,40,37,0.56)]">
                $
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor={`${id}-max`}>Max price</Label>
            <div className="relative">
              <Input
                aria-label="Enter maximum price"
                className="peer w-full border-[rgba(143,110,22,0.14)] bg-white/80 ps-6 text-[#2c2119]"
                id={`${id}-max`}
                inputMode="decimal"
                onBlur={() => handleBlurCommit(inputValues[1], 1)}
                onChange={(event) => handleInputChange(event, 1)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleBlurCommit(inputValues[1], 1);
                  }
                }}
                type="text"
                value={inputValues[1]}
              />
              <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-sm text-[rgba(40,40,37,0.56)]">
                $
              </span>
            </div>
          </div>
        </div>

        <Button className="w-full" variant="outline">
          Showing {itemCount} items
        </Button>
      </div>
    </section>
  );
}

export default CatalogPriceRange;

import { cn } from "../../lib/utils";

type CatalogSizeFilterProps = {
  options: string[];
  selectedSize: string | null;
  onSelect: (size: string | null) => void;
};

function CatalogSizeFilter({
  options,
  selectedSize,
  onSelect,
}: CatalogSizeFilterProps) {
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#171410]">
        Sizes
      </h3>
      <div className="flex flex-wrap gap-2">
        {options.map((size) => (
          <button
            className={cn(
              "inline-flex min-h-10 min-w-10 items-center justify-center border px-3 text-sm transition-colors duration-200",
              selectedSize === size
                ? "border-[rgba(143,110,22,0.18)] bg-[#f3e6cc] text-[#2b1f18]"
                : "border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] text-[rgba(40,40,37,0.72)] hover:border-[rgba(143,110,22,0.22)] hover:text-[#171410]",
            )}
            key={size}
            onClick={() => onSelect(selectedSize === size ? null : size)}
            type="button"
          >
            {size}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CatalogSizeFilter;

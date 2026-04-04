import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import type { Category } from "../../types/api";

type ChipProps = {
  label: string;
  onRemove: () => void;
};

type CatalogActiveFiltersProps = {
  selectedCategory: Category | null;
  selectedCategoryLabel: string | null;
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  priceRange: number[];
  selectedSize: string | null;
  selectedTag: string | null;
  onClearCategory: () => void;
  onClearPrice: () => void;
  onClearSearch: () => void;
  onClearSize: () => void;
  onClearTag: () => void;
};

function FilterChip({ label, onRemove }: ChipProps) {
  return (
    <button
      className="inline-flex items-center gap-2 border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] px-3 py-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#2c2119] transition-colors duration-200 hover:border-[rgba(143,110,22,0.22)] hover:bg-[#f3e6cc]"
      onClick={onRemove}
      type="button"
    >
      {label}
      <X className="h-3.5 w-3.5" />
    </button>
  );
}

function CatalogActiveFilters({
  selectedCategory,
  selectedCategoryLabel,
  searchQuery,
  minPrice,
  maxPrice,
  priceRange,
  selectedSize,
  selectedTag,
  onClearCategory,
  onClearPrice,
  onClearSearch,
  onClearSize,
  onClearTag,
}: CatalogActiveFiltersProps) {
  const hasPriceFilter =
    priceRange.length === 2 &&
    (priceRange[0] !== minPrice || priceRange[1] !== maxPrice);
  const hasFilters =
    Boolean(selectedCategory) ||
    hasPriceFilter ||
    Boolean(searchQuery) ||
    Boolean(selectedSize) ||
    Boolean(selectedTag);

  return (
    <div
      className={cn(
        "mb-6 flex min-h-11 flex-wrap items-center gap-3 border-b border-[rgba(143,110,22,0.14)] pb-6",
        !hasFilters && "text-[rgba(40,40,37,0.66)]",
      )}
    >
      {selectedCategory ? (
        <FilterChip
          label={`Category: ${selectedCategoryLabel ?? selectedCategory.name}`}
          onRemove={onClearCategory}
        />
      ) : null}

      {hasPriceFilter ? (
        <FilterChip
          label={`Price: $${priceRange[0]} - $${priceRange[1]}`}
          onRemove={onClearPrice}
        />
      ) : null}

      {searchQuery ? (
        <FilterChip label={`Search: ${searchQuery}`} onRemove={onClearSearch} />
      ) : null}

      {selectedSize ? (
        <FilterChip label={`Size: ${selectedSize}`} onRemove={onClearSize} />
      ) : null}

      {selectedTag ? (
        <FilterChip label={selectedTag} onRemove={onClearTag} />
      ) : null}

      {!hasFilters ? (
        <p className="text-sm text-[rgba(40,40,37,0.66)]">
          All products are currently visible. Select a category or visual filter
          to narrow the view.
        </p>
      ) : null}
    </div>
  );
}

export default CatalogActiveFilters;

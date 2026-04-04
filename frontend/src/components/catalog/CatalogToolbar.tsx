import { ChevronDown, SlidersHorizontal } from "lucide-react";

type CatalogToolbarProps = {
  productCount: number;
  sortValue: string;
  onSortChange: (value: string) => void;
};

function CatalogToolbar({
  productCount,
  sortValue,
  onSortChange,
}: CatalogToolbarProps) {
  return (
    <div className="flex flex-col gap-3 lg:items-end">
      <div className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#d0b67a]">
        <SlidersHorizontal className="h-4 w-4" />
        Sorting
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] px-4 py-3 text-sm text-[rgba(40,40,37,0.72)]">
          {productCount} products
        </div>

        <label className="relative">
          <span className="sr-only">Sort products</span>
          <select
            className="appearance-none border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] px-4 py-3 pr-10 text-sm text-[#171410] outline-none transition-colors duration-200 hover:border-[rgba(143,110,22,0.24)]"
            onChange={(event) => onSortChange(event.target.value)}
            value={sortValue}
          >
            <option value="featured">Featured</option>
            <option value="latest">Latest</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c9ae73]" />
        </label>
      </div>
    </div>
  );
}

export default CatalogToolbar;

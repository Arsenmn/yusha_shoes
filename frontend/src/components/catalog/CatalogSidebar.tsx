import type { Category } from "../../types/api";
import CatalogPriceRange from "./CatalogPriceRange";
import CatalogSearch from "./CatalogSearch";
import CatalogSizeFilter from "./CatalogSizeFilter";
import CatalogTagFilter from "./CatalogTagFilter";
import CategoryList from "./CategoryList";

type CatalogSidebarProps = {
  categories: Category[];
  disabled?: boolean;
  searchQuery: string;
  selectedCategoryId: number | null;
  priceRange: number[];
  minPrice: number;
  maxPrice: number;
  visibleProductCount: number;
  selectedSize: string | null;
  selectedTag: string | null;
  sizeOptions: string[];
  tagOptions: string[];
  onSearchChange: (value: string) => void;
  onPriceRangeChange: (value: number[]) => void;
  onSelectCategory: (categoryId: number | null) => void;
  onSelectSize: (size: string | null) => void;
  onSelectTag: (tag: string | null) => void;
};

function CatalogSidebar({
  categories,
  disabled = false,
  searchQuery,
  selectedCategoryId,
  priceRange,
  minPrice,
  maxPrice,
  visibleProductCount,
  selectedSize,
  selectedTag,
  sizeOptions,
  tagOptions,
  onSearchChange,
  onPriceRangeChange,
  onSelectCategory,
  onSelectSize,
  onSelectTag,
}: CatalogSidebarProps) {
  return (
    <aside className="bg-[#fff8dc] p-5 lg:p-6">
      <div className="space-y-6 lg:sticky lg:top-5">
        <div className="border-b border-[rgba(143,110,22,0.12)] pb-4">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#d7b96f]">
            Filters
          </p>
        </div>

        <CatalogSearch value={searchQuery} onChange={onSearchChange} />

        <CategoryList
          categories={categories}
          disabled={disabled}
          selectedCategoryId={selectedCategoryId}
          onSelect={onSelectCategory}
        />

        <CatalogPriceRange
          itemCount={visibleProductCount}
          maxPrice={maxPrice}
          minPrice={minPrice}
          onValueChange={onPriceRangeChange}
          value={priceRange}
        />

        <CatalogSizeFilter
          options={sizeOptions}
          selectedSize={selectedSize}
          onSelect={onSelectSize}
        />

        <CatalogTagFilter
          options={tagOptions}
          selectedTag={selectedTag}
          onSelect={onSelectTag}
        />
      </div>
    </aside>
  );
}

export default CatalogSidebar;

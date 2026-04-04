import { cn } from "../../lib/utils";
import type { Category, Product } from "../../types/api";

type CategoryCardFilterProps = {
  categories: Category[];
  products: Product[];
  selectedCategoryId: number | null;
  onSelect: (categoryId: number | null) => void;
  disabled?: boolean;
};

function CategoryCardFilter({
  categories,
  products,
  selectedCategoryId,
  onSelect,
  disabled = false,
}: CategoryCardFilterProps) {
  return (
    <div className="grid gap-4" aria-label="Category filter cards">
      <div className="flex flex-wrap gap-4">
        <button
          className={cn(
            "group relative flex h-[272px] w-[204px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[0.8rem] border border-black/10 bg-[linear-gradient(180deg,#fff9ef_0%,#f7eedb_100%)] shadow-[0_12px_26px_rgba(0,0,0,0.08)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70",
            selectedCategoryId === null &&
              "border-[#d86a63] shadow-[0_14px_30px_rgba(216,106,99,0.18)]",
          )}
          onClick={() => onSelect(null)}
          type="button"
          disabled={disabled}
        >
          <div className="relative h-[172px] w-full overflow-hidden bg-[linear-gradient(180deg,#f4d6d2_0%,#e7b0a4_100%)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_28%)]" />
            <div className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              {products.length} products
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between px-3 py-3 text-left">
            <div>
              <strong className="block text-sm font-semibold uppercase tracking-[0.08em] text-[#171714]">
                All products
              </strong>
              <p className="mt-1 line-clamp-2 text-xs text-[#6c6759]">
                Browse every live category and product in one grid.
              </p>
            </div>
            <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8a8474]">
              Show everything
            </span>
          </div>
        </button>

        {categories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.categoryId === category.id,
          );
          const matchingProduct = categoryProducts.find(
            (product) => Boolean(product.imageUrl),
          );
          const imageUrl = category.imageUrl ?? matchingProduct?.imageUrl ?? null;

          return (
            <button
              key={category.id}
              className={cn(
                "group relative flex h-[272px] w-[204px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[0.8rem] border border-black/10 bg-transparent text-left shadow-[0_12px_26px_rgba(0,0,0,0.1)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70",
                selectedCategoryId === category.id &&
                  "border-[#d86a63] shadow-[0_14px_30px_rgba(216,106,99,0.18)]",
              )}
              onClick={() => onSelect(category.id)}
              type="button"
              disabled={disabled}
            >
              <div className="relative h-[172px] w-full overflow-hidden bg-[linear-gradient(180deg,#f2e2bc_0%,#d4b56a_100%)]">
                {imageUrl ? (
                  <>
                    <img
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={imageUrl}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  </>
                ) : null}
                <div className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {categoryProducts.length} products
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between px-3 py-3">
                <div>
                  <strong className="block text-sm font-semibold uppercase tracking-[0.08em] text-[#171714]">
                    {category.name}
                  </strong>
                  <p className="mt-1 line-clamp-2 text-xs text-[#6c6759]">
                    {matchingProduct?.name ?? "Open this category in the catalogue."}
                  </p>
                </div>
                <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8a8474]">
                  Filter catalogue
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryCardFilter;

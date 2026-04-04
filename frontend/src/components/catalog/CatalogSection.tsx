import { useEffect, useState } from "react";
import { cn } from "../../lib/utils";
import { getCategories, getProducts } from "../../services/catalog";
import type { Category, Product } from "../../types/api";
import CatalogActiveFilters from "./CatalogActiveFilters";
import CatalogSidebar from "./CatalogSidebar";
import CatalogToolbar from "./CatalogToolbar";
import ProductGrid from "./ProductGrid";
import { getCategoryPath } from "../../lib/category-tree";

const sizeOptions = ["28", "29", "30", "31", "32", "33"];
const tagOptions = ["New In", "Bestsellers", "Leather", "Soft Sole"];

function CatalogSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isProductsLoading, setIsProductsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState<number[]>([0, 0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortValue, setSortValue] = useState("featured");

  useEffect(() => {
    let isMounted = true;

    async function loadInitialData() {
      setIsInitialLoading(true);
      setError(null);

      try {
        const [categoriesResponse, productsResponse] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);

        if (!isMounted) {
          return;
        }

        setCategories(categoriesResponse);
        setAllProducts(productsResponse);
        setCategoryProducts(productsResponse);
      } catch (requestError) {
        if (!isMounted) {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load catalogue data.",
        );
      } finally {
        if (isMounted) {
          setIsInitialLoading(false);
        }
      }
    }

    void loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSelectCategory(categoryId: number | null) {
    setSelectedCategoryId(categoryId);
    setIsProductsLoading(true);
    setError(null);

    try {
      const productsResponse = await getProducts(categoryId);
      setCategoryProducts(productsResponse);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to load products.",
      );
    } finally {
      setIsProductsLoading(false);
    }
  }

  async function handleRetry() {
    setSelectedCategoryId(null);
    setIsInitialLoading(true);
    setError(null);

    try {
      const [categoriesResponse, productsResponse] = await Promise.all([
        getCategories(),
        getProducts(),
      ]);
      setCategories(categoriesResponse);
      setAllProducts(productsResponse);
      setCategoryProducts(productsResponse);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to load catalogue data.",
      );
    } finally {
      setIsInitialLoading(false);
    }
  }

  const selectedCategory =
    categories.find((category) => category.id === selectedCategoryId) ?? null;
  const selectedCategoryLabel = getCategoryPath(categories, selectedCategoryId);
  const minPrice =
    allProducts.length > 0
      ? Math.floor(Math.min(...allProducts.map((product) => product.price)))
      : 0;
  const maxPrice =
    allProducts.length > 0
      ? Math.ceil(Math.max(...allProducts.map((product) => product.price)))
      : 0;

  useEffect(() => {
    if (!allProducts.length) {
      return;
    }

    setPriceRange([minPrice, maxPrice]);
  }, [maxPrice, minPrice, allProducts.length]);

  const filteredProducts = categoryProducts.filter((product) => {
    if (priceRange.length < 2) {
      return true;
    }

    return product.price >= priceRange[0] && product.price <= priceRange[1];
  });

  return (
    <section
      className="relative overflow-hidden  bg-yellow-50 text-[#1f1a16] shadow-[0_24px_60px_rgba(120,90,23,0.1)]"
      id="catalogue"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,250,230,0.72),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(216,106,99,0.08),transparent_22%),linear-gradient(180deg,rgba(254,252,232,0.98)_0%,rgba(254,249,195,0.98)_100%)]" />

      <div className="relative grid gap-0 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <CatalogSidebar
          categories={categories}
          disabled={isProductsLoading || isInitialLoading}
          maxPrice={maxPrice}
          minPrice={minPrice}
          onPriceRangeChange={setPriceRange}
          searchQuery={searchQuery}
          selectedCategoryId={selectedCategoryId}
          priceRange={priceRange}
          selectedSize={selectedSize}
          selectedTag={selectedTag}
          sizeOptions={sizeOptions}
          tagOptions={tagOptions}
          visibleProductCount={filteredProducts.length}
          onSearchChange={setSearchQuery}
          onSelectCategory={handleSelectCategory}
          onSelectSize={setSelectedSize}
          onSelectTag={setSelectedTag}
        />

        <div className="p-5 md:p-7 lg:border-l lg:border-l-[rgba(143,110,22,0.12)] lg:p-8">
          <div className="mb-8 flex flex-col gap-5 border-b border-[rgba(143,110,22,0.12)] pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#d7b96f]">
                Catalogue
              </p>
              <h2 className="max-w-none text-[clamp(2.4rem,4vw,4.5rem)] leading-[0.9] tracking-[-0.06em] text-[#171410]">
                Curated pieces for modern daily wear
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-[rgba(40,40,37,0.72)] md:text-base">
                Browse the live backend catalogue in a cleaner editorial view.
                Category filtering remains connected to the current API.
              </p>
            </div>

            <CatalogToolbar
              productCount={filteredProducts.length}
              sortValue={sortValue}
              onSortChange={setSortValue}
            />
          </div>

          <CatalogActiveFilters
            maxPrice={maxPrice}
            minPrice={minPrice}
            onClearPrice={() => setPriceRange([minPrice, maxPrice])}
            searchQuery={searchQuery}
            priceRange={priceRange}
            selectedCategoryLabel={selectedCategoryLabel}
            selectedCategory={selectedCategory}
            selectedSize={selectedSize}
            selectedTag={selectedTag}
            onClearCategory={() => void handleSelectCategory(null)}
            onClearSearch={() => setSearchQuery("")}
            onClearSize={() => setSelectedSize(null)}
            onClearTag={() => setSelectedTag(null)}
          />

          {isInitialLoading ? (
            <div className="grid min-h-[24rem] place-items-start gap-3 border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] p-6">
              <strong className="text-lg text-[#171410]">
                Loading catalogue...
              </strong>
              <p className="max-w-lg text-sm leading-7 text-[rgba(40,40,37,0.72)]">
                Fetching categories and product cards from the backend API.
              </p>
            </div>
          ) : error ? (
            <div
              className={cn(
                "grid min-h-[24rem] place-items-start gap-3 border bg-[#fbf1ee] p-6",
                "border-[rgba(216,106,99,0.3)]",
              )}
            >
              <strong className="text-lg text-[#171410]">
                Catalogue is unavailable
              </strong>
              <p className="max-w-lg text-sm leading-7 text-[rgba(97,57,50,0.8)]">
                {error}
              </p>
              <button
                className="inline-flex min-h-[3rem] items-center justify-center border border-[rgba(143,110,22,0.14)] bg-[#f3e6cc] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#2c2119] transition-colors duration-200 hover:bg-[#fff2d6]"
                onClick={handleRetry}
                type="button"
              >
                Retry
              </button>
            </div>
          ) : isProductsLoading ? (
            <div className="grid min-h-[24rem] place-items-start gap-3 border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] p-6">
              <strong className="text-lg text-[#171410]">
                Refreshing products...
              </strong>
              <p className="max-w-lg text-sm leading-7 text-[rgba(40,40,37,0.72)]">
                Applying the selected category filter to the live product feed.
              </p>
            </div>
          ) : (
            <ProductGrid products={filteredProducts} />
          )}
        </div>
      </div>
    </section>
  );
}

export default CatalogSection;

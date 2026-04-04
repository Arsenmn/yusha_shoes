import type { Product } from "../../types/api";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Product[];
};

function ProductGrid({ products }: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="grid min-h-[24rem] place-items-start gap-3 border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] p-6">
        <strong className="text-lg text-[#171410]">No products found</strong>
        <p className="max-w-lg text-sm leading-7 text-[rgba(40,40,37,0.72)]">
          Try switching the category filter or add products in the admin section
          later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;

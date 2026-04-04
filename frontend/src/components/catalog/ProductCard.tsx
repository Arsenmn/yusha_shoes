import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/api";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const oldPrice = product.oldPrice;
  const hasDiscount = oldPrice !== null && oldPrice > product.price;

  return (
    <Link
      className="block no-underline"
      to={`/products/${product.id}`}
    >
      <article className="group flex min-h-full flex-col overflow-hidden border border-[rgba(143,110,22,0.12)] bg-[#fffaf0] transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[rgba(143,110,22,0.22)] hover:bg-[#fff7ea] hover:shadow-[0_20px_40px_rgba(120,90,23,0.12)]">
        <div className="relative border-b border-[rgba(143,110,22,0.12)] bg-[radial-gradient(circle_at_top,rgba(243,230,204,0.7),transparent_42%),linear-gradient(180deg,#f8efdd_0%,#f3e7d0_100%)] p-5">
          <button
            aria-label={`Add ${product.name} to wishlist`}
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(143,110,22,0.12)] bg-[rgba(255,250,240,0.84)] text-[#8f6e16] backdrop-blur-sm transition-colors duration-200 hover:text-[#5a4111]"
            onClick={(event) => event.preventDefault()}
            type="button"
          >
            <Heart className="h-4.5 w-4.5" />
          </button>

          <div className="mx-auto flex aspect-[4/4.8] w-full max-w-[18rem] items-center justify-center overflow-hidden">
            <img
              alt={product.name}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              src={product.imageUrl}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-5 p-5">
          <div className="space-y-3">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#b8923e]">
              {product.category?.name ?? "Catalogue item"}
            </p>
            <h3 className="mb-0 max-w-none text-[1.2rem] font-medium leading-[1.18] tracking-[-0.03em] text-[#171410]">
              {product.name}
            </h3>
            <p className="line-clamp-2 max-w-none text-sm leading-7 text-[rgba(40,40,37,0.72)]">
              {product.description}
            </p>
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-[rgba(143,110,22,0.12)] pt-4">
            <div className="flex items-center gap-3">
              <strong className="text-lg font-medium text-[#171410]">
                ${product.price.toFixed(2)}
              </strong>
              {hasDiscount ? (
                <span className="text-sm text-[rgba(120,95,60,0.72)] line-through">
                  ${oldPrice.toFixed(2)}
                </span>
              ) : null}
            </div>

            {hasDiscount ? (
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#b8923e]">
                Sale
              </span>
            ) : null}
          </div>
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;

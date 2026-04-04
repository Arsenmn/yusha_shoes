import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ApiError } from "../../services/api";
import { getProduct } from "../../services/catalog";
import type { Product } from "../../types/api";

function ProductDetailsPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const parsedId = Number(productId);

    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      setProduct(null);
      setError("Product not found");
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    async function loadProduct() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getProduct(parsedId);

        if (!isMounted) {
          return;
        }

        setProduct(response);
      } catch (requestError) {
        if (!isMounted) {
          return;
        }

        if (requestError instanceof ApiError && requestError.status === 404) {
          setError("Product not found");
        } else {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Unable to load product details.",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadProduct();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const priceLabel = useMemo(() => {
    if (!product) {
      return null;
    }

    return `$${product.price.toFixed(2)}`;
  }, [product]);

  const oldPriceLabel = useMemo(() => {
    if (!product?.oldPrice || product.oldPrice <= product.price) {
      return null;
    }

    return `$${product.oldPrice.toFixed(2)}`;
  }, [product]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[linear-gradient(180deg,#f7f1dd_0%,#fffdf7_100%)] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl place-items-center rounded-[2.2rem] border border-[rgba(143,110,22,0.12)] bg-white/70 p-10 shadow-[0_1.5rem_3rem_rgba(177,145,72,0.08)]">
          <div className="space-y-3 text-center">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-[#b8923e]">
              Product details
            </p>
            <h1 className="text-3xl text-[#171410]">Loading product...</h1>
            <p className="text-[rgba(40,40,37,0.72)]">
              Preparing the full product page from live catalogue data.
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen bg-[linear-gradient(180deg,#f7f1dd_0%,#fffdf7_100%)] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl place-items-center rounded-[2.2rem] border border-[rgba(143,110,22,0.12)] bg-white/78 p-10 shadow-[0_1.5rem_3rem_rgba(177,145,72,0.08)]">
          <div className="max-w-xl space-y-4 text-center">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-[#b8923e]">
              Product details
            </p>
            <h1 className="text-3xl text-[#171410]">
              {error === "Product not found"
                ? "This product does not exist"
                : "Unable to load this page"}
            </h1>
            <p className="text-[rgba(40,40,37,0.72)]">
              {error === "Product not found"
                ? "The product may have been removed or the link is incorrect."
                : error}
            </p>
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(143,110,22,0.14)] bg-[#fff5dc] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#5a4111] no-underline transition-colors duration-200 hover:bg-[#ffeec3]"
              to="/#catalogue"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to catalogue
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f7f1dd_0%,#fffdf7_100%)] px-4 py-4 sm:px-6 lg:px-8">
      <section className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-[2.3rem] border border-[rgba(143,110,22,0.12)] bg-[radial-gradient(circle_at_top_left,rgba(255,246,214,0.9),transparent_28%),linear-gradient(180deg,rgba(255,252,243,0.98)_0%,rgba(255,248,232,0.98)_100%)] shadow-[0_1.8rem_4rem_rgba(177,145,72,0.12)] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <Link
                className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.26em] text-[#8f6e16] no-underline transition-colors duration-200 hover:text-[#5a4111]"
                to="/#catalogue"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to catalogue
              </Link>
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(143,110,22,0.12)] bg-white/70 px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#8f6e16]">
                <span className="h-2 w-2 rounded-full bg-[#d7b96f]" />
                Yusha Shoes
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                aria-label="Save product"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(143,110,22,0.12)] bg-white/72 text-[#8f6e16] transition-colors duration-200 hover:text-[#5a4111]"
                type="button"
              >
                <Heart className="h-4.5 w-4.5" />
              </button>
              <button
                aria-label="Next product"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(143,110,22,0.12)] bg-white/72 text-[#8f6e16] transition-colors duration-200 hover:text-[#5a4111]"
                type="button"
              >
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          <div className="max-w-2xl space-y-6">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-[#b8923e]">
              {product.category?.name ?? "Product"}
            </p>
            <h1 className="max-w-none text-[clamp(3rem,7vw,6.4rem)] leading-[0.88] tracking-[-0.07em] text-[#171410]">
              {product.name}
            </h1>
            <p className="max-w-xl text-base leading-8 text-[rgba(40,40,37,0.72)] sm:text-lg">
              {product.description ||
                "A carefully selected piece from the Yusha catalogue with a soft, premium presentation and everyday wearability."}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-[1.6rem] border border-[rgba(143,110,22,0.12)] bg-white/72 px-5 py-4">
                <p className="mb-1 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#b8923e]">
                  Price
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-medium text-[#171410]">
                    {priceLabel}
                  </span>
                  {oldPriceLabel ? (
                    <span className="text-sm text-[rgba(120,95,60,0.72)] line-through">
                      {oldPriceLabel}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="rounded-[1.6rem] border border-[rgba(143,110,22,0.12)] bg-white/72 px-5 py-4">
                <p className="mb-1 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#b8923e]">
                  Availability
                </p>
                <span className="text-sm text-[#171410]">
                  {product.isActive ? "Available now" : "Temporarily unavailable"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(143,110,22,0.12)] bg-white/78 px-3 py-2">
                <button
                  aria-label="Decrease quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(143,110,22,0.1)] text-[#5a4111] transition-colors duration-200 hover:bg-[#fff1cc]"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  type="button"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-6 text-center text-sm font-semibold text-[#171410]">
                  {quantity}
                </span>
                <button
                  aria-label="Increase quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(143,110,22,0.1)] text-[#5a4111] transition-colors duration-200 hover:bg-[#fff1cc]"
                  onClick={() => setQuantity((current) => current + 1)}
                  type="button"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                className="inline-flex min-h-[3.5rem] items-center justify-center rounded-full bg-[#171410] px-7 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#2b221a]"
                type="button"
              >
                Add to cart
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <article className="rounded-[1.4rem] border border-[rgba(143,110,22,0.12)] bg-white/68 p-4">
              <Truck className="mb-4 h-5 w-5 text-[#8f6e16]" />
              <p className="mb-1 text-sm font-semibold text-[#171410]">
                Fast pickup
              </p>
              <p className="text-sm leading-6 text-[rgba(40,40,37,0.68)]">
                Pick up from Yusha branches in Taraz.
              </p>
            </article>
            <article className="rounded-[1.4rem] border border-[rgba(143,110,22,0.12)] bg-white/68 p-4">
              <ShieldCheck className="mb-4 h-5 w-5 text-[#8f6e16]" />
              <p className="mb-1 text-sm font-semibold text-[#171410]">
                Quality selection
              </p>
              <p className="text-sm leading-6 text-[rgba(40,40,37,0.68)]">
                Curated catalogue items with a clean premium presentation.
              </p>
            </article>
            <article className="rounded-[1.4rem] border border-[rgba(143,110,22,0.12)] bg-white/68 p-4">
              <Sparkles className="mb-4 h-5 w-5 text-[#8f6e16]" />
              <p className="mb-1 text-sm font-semibold text-[#171410]">
                Yusha style
              </p>
              <p className="text-sm leading-6 text-[rgba(40,40,37,0.68)]">
                Warm, minimal, and family-focused product selection.
              </p>
            </article>
          </div>
        </div>

        <div className="relative flex min-h-[32rem] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.86),transparent_40%),linear-gradient(180deg,#f8efdd_0%,#f2e1bd_100%)] p-6 sm:p-10 lg:p-12">
          <div className="absolute right-6 top-6 z-10 flex items-center gap-2">
            <span className="rounded-full border border-[rgba(143,110,22,0.12)] bg-white/72 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#8f6e16]">
              {product.category?.name ?? "Yusha item"}
            </span>
          </div>

          <div className="absolute inset-x-8 bottom-8 h-24 rounded-[2rem] bg-[linear-gradient(180deg,rgba(239,221,184,0.16)_0%,rgba(215,185,111,0.28)_100%)] blur-2xl" />

          <img
            alt={product.name}
            className="relative z-10 max-h-[78vh] w-full max-w-[36rem] object-contain"
            src={product.imageUrl}
          />

          <aside className="absolute bottom-6 right-6 z-20 w-[min(22rem,calc(100%-3rem))] rounded-[1.8rem] border border-[rgba(143,110,22,0.12)] bg-white/86 p-5 backdrop-blur-sm shadow-[0_1.2rem_2.8rem_rgba(177,145,72,0.14)]">
            <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#b8923e]">
              Product details
            </p>
            <h2 className="mb-3 text-2xl text-[#171410]">{product.name}</h2>
            <dl className="space-y-3 text-sm text-[rgba(40,40,37,0.72)]">
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(143,110,22,0.1)] pb-3">
                <dt className="uppercase tracking-[0.16em] text-[#8f6e16]">
                  Category
                </dt>
                <dd className="text-right text-[#171410]">
                  {product.category?.name ?? "General catalogue"}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(143,110,22,0.1)] pb-3">
                <dt className="uppercase tracking-[0.16em] text-[#8f6e16]">
                  Product ID
                </dt>
                <dd className="text-right text-[#171410]">#{product.id}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="uppercase tracking-[0.16em] text-[#8f6e16]">
                  Slug
                </dt>
                <dd className="text-right text-[#171410]">{product.slug}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default ProductDetailsPage;

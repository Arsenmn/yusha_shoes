import { useEffect, useState } from "react";
import CatalogSection from "../../components/catalog/CatalogSection";
import { FooterTapedDesign } from "../../components/ui/FooterTapedDesign";
import { getCategories, getProducts } from "../../services/catalog";
import type { Category, Product } from "../../types/api";
import { isAdminAuthenticated } from "../../utils/auth";
import Hero from "@/components/home/Hero";
import Header from "@/components/home/Header";
import CategoryProgressCarousel from "@/components/home/CategoryProgressCarousel";
import TextMarqueeSection from "@/components/home/TextMarqueeSection";
import ProductsCarousel from "@/components/ui/executive-impact-carousel";
import { VercelFeatureOne } from "@/components/ui/vercep-feature-1";

type FeaturedCategoryCard = {
  id: number;
  title: string;
  description: string;
  meta: string;
  imageUrl: string;
  href: string;
};

function LandingPage() {
  const adminHref = isAdminAuthenticated() ? "/admin" : "/admin/login";
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeMenu, setActiveMenu] = useState<
    "categories" | "products" | null
  >(null);

  useEffect(() => {
    let isMounted = true;

    async function loadHeaderData() {
      try {
        const [categoriesResponse, productsResponse] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);

        if (!isMounted) {
          return;
        }

        setCategories(categoriesResponse);
        setProducts(productsResponse);
      } catch {
        if (!isMounted) {
          return;
        }

        setCategories([]);
        setProducts([]);
      }
    }

    void loadHeaderData();

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredCategoryCards: FeaturedCategoryCard[] = categories
    .map((category) => {
      const matchingProduct = products.find(
        (product) => product.categoryId === category.id,
      );
      const productCount = products.filter(
        (product) => product.categoryId === category.id,
      ).length;
      const imageUrl = category.imageUrl ?? matchingProduct?.imageUrl ?? null;

      if (!matchingProduct || !imageUrl || productCount === 0) {
        return null;
      }

      return {
        id: category.id,
        title: category.name,
        description: matchingProduct.name,
        meta: `${productCount} products`,
        imageUrl,
        href: `#catalogue`,
      };
    })
    .filter((card): card is NonNullable<typeof card> => card !== null)
    .slice(0, 3);

  const featuredProduct = products.find((product) => product.imageUrl)?.imageUrl
    ? (products.find((product) => product.imageUrl) ?? null)
    : null;
  const heroMediaSrc =
    featuredProduct?.imageUrl ?? featuredCategoryCards[0]?.imageUrl ?? "";
  const heroBackgroundSrc =
    featuredProduct?.category?.imageUrl ??
    featuredProduct?.imageUrl ??
    featuredCategoryCards[0]?.imageUrl ??
    "";
  return (
    <div
      className="relative"
      style={{
        width: "100vw",
        maxWidth: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      <Header
        activeMenu={activeMenu}
        adminHref={adminHref}
        categories={categories}
        isAdmin={isAdminAuthenticated()}
        onCloseMenu={() => setActiveMenu(null)}
        onOpenCategories={() => setActiveMenu("categories")}
        onOpenProducts={() => setActiveMenu("products")}
        products={products}
      />

      <main className="flex w-full flex-col pb-8">
        <Hero
          featuredProduct={featuredProduct}
          heroBackgroundSrc={heroBackgroundSrc}
          heroMediaSrc={heroMediaSrc}
        />

        <VercelFeatureOne />

        <CategoryProgressCarousel />

        <TextMarqueeSection />

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4">
          <div
            className="w-screen max-w-none"
            style={{
              marginLeft: "calc(50% - 50vw)",
              marginRight: "calc(50% - 50vw)",
            }}
          >
            <CatalogSection />
          </div>

          <ProductsCarousel />

          <FooterTapedDesign />
        </div>
      </main>
    </div>
  );
}

export default LandingPage;

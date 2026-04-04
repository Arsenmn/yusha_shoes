import type { Product } from "../../types/api";
import ScrollHero from "../ui/hero/ScrollHero";

type HeroProps = {
  featuredProduct: Product | null;
  heroBackgroundSrc: string;
  heroMediaSrc: string;
};

const fallbackHeroMediaSrc =
  "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1400&auto=format&fit=crop";
const fallbackHeroBackgroundSrc =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop";

function Hero({ featuredProduct }: HeroProps) {
  const mediaSrc = fallbackHeroMediaSrc;
  const backgroundSrc = fallbackHeroBackgroundSrc;

  return (
    <section id="home">
      <ScrollHero
        mediaType="image"
        mediaSrc={mediaSrc}
        bgImageSrc={backgroundSrc}
        title="Yusha Shoes"
        date={featuredProduct?.category?.name ?? "Signature Collection"}
        scrollToExpand="Scroll to expand"
        textBlend
      />
    </section>
  );
}

export default Hero;

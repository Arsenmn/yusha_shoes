import { useEffect } from "react";
import {
  Baby,
  Backpack,
  Footprints,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  ProgressSlider,
  SliderBtn,
  SliderBtnGroup,
  SliderContent,
  SliderWrapper,
} from "@/components/ui/slider/MainSlider";

type CategorySlide = {
  image: string;
  title: string;
  description: string;
  sliderName: string;
  icon: LucideIcon;
  accent: string;
  stats: string;
};

const items: CategorySlide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1600&auto=format&fit=crop",
    title: "Everyday Pairs",
    description:
      "Daily-wear kids shoes for kindergarten, school days, and weekend walks in Taraz.",
    sliderName: "kids-shoes",
    icon: Footprints,
    accent: "Taraz favorite",
    stats: "Daily selection",
  },
  {
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
    title: "Seasonal Looks",
    description:
      "Warm-toned sets and kids clothing pieces that fit the Yusha store mood and seasonal wardrobe.",
    sliderName: "hats",
    icon: Sparkles,
    accent: "Instagram picks",
    stats: "Store updates",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1600&auto=format&fit=crop",
    title: "School Ready",
    description:
      "Comfortable choices for active children, with easy pairs and practical pieces parents can pick fast.",
    sliderName: "backpacks",
    icon: Backpack,
    accent: "Parent choice",
    stats: "Comfort first",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=1600&auto=format&fit=crop",
    title: "First Steps",
    description:
      "Soft starter pairs and smaller-size essentials chosen with the same care the shop promises to local families.",
    sliderName: "baby-essentials",
    icon: Baby,
    accent: "With love",
    stats: "For little ones",
  },
];

function CategoryProgressCarousel() {
  useEffect(() => {
    items.forEach((item) => {
      const image = new Image();
      image.src = item.image;
    });
  }, []);

  return (
    <section
      className="relative min-h-[100svh] overflow-hidden border-y border-[rgba(132,102,29,0.14)] bg-[#f6ecd5] shadow-[0_1.2rem_2.6rem_rgba(120,90,23,0.14)]"
      id="category-showcase"
    >
      <ProgressSlider
        activeSlider={items[0].sliderName}
        className="min-h-[100svh]"
        duration={6200}
        fastDuration={240}
      >
        <SliderContent className="min-h-[100svh]">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <SliderWrapper
                key={item.sliderName}
                value={item.sliderName}
                className="min-h-[100svh]"
              >
                <div className="relative min-h-[100svh]">
                  <img
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    decoding="async"
                    fetchPriority={
                      item.sliderName === items[0].sliderName ? "high" : "auto"
                    }
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,13,7,0.82)_0%,rgba(18,13,7,0.46)_38%,rgba(18,13,7,0.14)_100%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,229,151,0.18),transparent_28%)]" />

                  <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-between px-6 pb-52 pt-6 text-white md:px-10 md:pb-56 md:pt-10">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-4 py-2 text-[0.72rem] font-bold uppercase tracking-[0.18em] backdrop-blur-sm">
                        <Icon className="h-4 w-4" />
                        Yusha Taraz
                      </span>
                      <span className="rounded-full border border-white/10 bg-[#d86a63] px-4 py-2 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white">
                        {item.accent}
                      </span>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
                      <div className="max-w-[44rem]">
                        <h2 className="max-w-[10ch] text-[clamp(3.3rem,9vw,7rem)] leading-[0.88] tracking-[-0.07em] text-[#fff2c8]">
                          {item.title}
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </SliderWrapper>
            );
          })}
        </SliderContent>

        <SliderBtnGroup className="absolute bottom-0 left-0 right-0 z-20 grid border-t border-white/12 bg-[rgba(17,12,8,0.58)] backdrop-blur-md md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <SliderBtn
                key={item.sliderName}
                value={item.sliderName}
                className="min-h-[8.75rem] border-r border-white/10 bg-white/[0.03] px-4 py-4 text-white hover:opacity-100 last:border-r-0"
                progressBarClass="h-full bg-[linear-gradient(90deg,rgba(255,242,200,0.22)_0%,rgba(216,106,99,0.34)_100%)]"
              >
                <div className="relative z-10 flex h-full flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/12">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#ffe29a]">
                      {item.accent}
                    </span>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl text-white">{item.title}</h3>
                    <p className="text-sm leading-6 text-white/88">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SliderBtn>
            );
          })}
        </SliderBtnGroup>
      </ProgressSlider>
    </section>
  );
}

export default CategoryProgressCarousel;

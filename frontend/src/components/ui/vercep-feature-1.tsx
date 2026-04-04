import {
  BadgeCheck,
  CircleDollarSign,
  Gem,
  Lightbulb,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Marquee } from "@/components/ui/marquee";

const marqueeData = [
  "Taraz, Aiteke bi 8a",
  "Taraz, Samal 24",
  "Daily from 09:30 to 19:30",
  "+7 (777) 914-52-58",
  "Instagram: @yusha.shoes.taraz",
  "Kids shoes and clothing",
  "Bonus program from 3%",
  "Shoes with love for your children",
  "Good choice in sizes and styles",
  "Customers mention polite consultants",
  "Warm everyday pairs and school styles",
  "Two branches in Taraz",
];

const features = [
  {
    description:
      "Yusha operates as a kids shoes and clothing store in Taraz with two public branches: Aiteke bi 8a and Samal 24.",
    icon: Lightbulb,
    title: "Two Taraz locations",
  },
  {
    description:
      "Public listings show daily working hours from 09:30 to 19:30, a WhatsApp-ready phone number, and an active Instagram storefront for updates.",
    icon: CircleDollarSign,
    title: "Easy to reach",
  },
  {
    description:
      "The assortment includes kids shoes and clothing, and published prices show everyday sneakers, sandals, shirts, and sports sets across different sizes.",
    icon: BadgeCheck,
    title: "Shoes and outfits",
  },
  {
    description:
      "Customer reviews repeatedly mention strong choice, comfortable shoes, good service, bonus accruals, and friendly consultants in both branches.",
    icon: Gem,
    title: "Trusted by local parents",
  },
];

function VercelFeatureOne() {
  const m1 = marqueeData.slice(0, marqueeData.length / 3);
  const m2 = marqueeData.slice(
    marqueeData.length / 3,
    (marqueeData.length / 3) * 2,
  );
  const m3 = marqueeData.slice((marqueeData.length / 3) * 2);

  return (
    <section className="relative -mt-20 bg-yellow-50 pt-20 text-black sm:-mt-40 sm:pt-40">
      <div className="mx-auto max-w-full">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 px-5 text-center md:px-10">
          <h2 className="max-w-3xl font-medium text-4xl sm:text-5xl lg:text-6xl">
            Yusha in Taraz for kids shoes, clothing, and everyday comfort
          </h2>
          <p className="max-w-xl text-base md:text-lg">
            Public store listings describe Yusha as a kids shoes and clothing
            shop in Taraz with two branches, daily opening hours, a bonus
            program, and Instagram-based communication. The positioning is
            simple: practical pairs and outfits selected with care for children.
          </p>
          <div className="relative mx-auto max-w-3xl overflow-hidden">
            <div className="absolute left-0 z-50 h-full w-20 bg-linear-to-r from-yellow-50" />
            <div className="absolute right-0 z-50 h-full w-20 bg-linear-to-l from-yellow-50" />

            <div className="-mx-6 flex w-screen flex-col md:-mx-10 lg:-mx-16">
              <Marquee className="[--duration:45s] [--gap:0.75rem]" repeat={4}>
                {m1.map((question) => (
                  <Badge
                    className="rounded-none border-[#edebbe] bg-[#edebbe] px-3 py-1"
                    key={question}
                    size="lg"
                    variant="outline"
                  >
                    {question}
                  </Badge>
                ))}
              </Marquee>

              <Marquee
                className="[--duration:50s] [--gap:0.75rem]"
                repeat={4}
                reverse
              >
                {m2.map((question) => (
                  <Badge
                    className="rounded-none border-[#edebbe] bg-[#edebbe] px-3 py-1"
                    key={question}
                    size="lg"
                    variant="outline"
                  >
                    {question}
                  </Badge>
                ))}
              </Marquee>

              <Marquee className="[--duration:42s] [--gap:0.75rem]" repeat={4}>
                {m3.map((question) => (
                  <Badge
                    className="rounded-none border-[#edebbe] bg-[#edebbe] px-3 py-1"
                    key={question}
                    size="lg"
                    variant="outline"
                  >
                    {question}
                  </Badge>
                ))}
              </Marquee>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-dashed border-neutral-600 sm:grid-cols-2 sm:divide-x sm:divide-dashed sm:divide-neutral-600 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                className="flex flex-col gap-5 px-5 py-8 last:border-b-0 lg:border-b-0 lg:px-6 lg:py-10"
                key={feature.title}
              >
                <Icon className="size-12 text-neutral-700" />

                <div className="flex flex-col gap-2 pt-10 lg:pt-20">
                  <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { VercelFeatureOne };

"use client";

import { useEffect, useState } from "react";
import ScrollExpandMedia from "@/components/ui/hero/ScrollHero";

interface MediaAbout {
  overview: string;
  conclusion: string;
}

interface MediaContent {
  src: string;
  poster?: string;
  background: string;
  title: string;
  date: string;
  scrollToExpand: string;
  about: MediaAbout;
}

interface MediaContentCollection {
  [key: string]: MediaContent;
}

const sampleMediaContent: MediaContentCollection = {
  video: {
    src: "/videos/yusha.MP4",
    poster:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1280&auto=format&fit=crop",
    background:
      "https://images.unsplash.com/photo-1513279922550-250c2129b13a?q=80&w=1920&auto=format&fit=crop",
    title: "Immersive Product Experience",
    date: "Editorial Drop",
    scrollToExpand: "Scroll to Expand Demo",
    about: {
      overview:
        "This is a demonstration of the ScrollExpandMedia component with a video. As you scroll, the video expands to fill more of the screen and reveals supporting content beneath it.",
      conclusion:
        "The same component works for editorial product heroes, campaigns, and category launches. Swap the data and keep the interaction intact.",
    },
  },
  image: {
    src: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?q=80&w=1280&auto=format&fit=crop",
    background:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1920&auto=format&fit=crop",
    title: "Dynamic Image Showcase",
    date: "Everyday Comfort",
    scrollToExpand: "Scroll to Expand Demo",
    about: {
      overview:
        "This is a demonstration of the ScrollExpandMedia component with an image. The same smooth expansion effect also works with still media.",
      conclusion:
        "You can use this version when you want the interaction without maintaining video assets.",
    },
  },
};

const MediaContent = ({ mediaType }: { mediaType: "video" | "image" }) => {
  const currentMedia = sampleMediaContent[mediaType];

  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="mb-6 text-3xl font-bold text-black">
        About This Component
      </h2>
      <p className="mb-8 text-lg text-black">{currentMedia.about.overview}</p>
      <p className="mb-8 text-lg text-black">{currentMedia.about.conclusion}</p>
    </div>
  );
};

export const VideoExpansionTextBlend = () => {
  const mediaType = "video";
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("resetSection"));
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        posterSrc={currentMedia.poster}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
        textBlend
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

export const ImageExpansionTextBlend = () => {
  const mediaType = "image";
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("resetSection"));
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
        textBlend
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

const Demo = () => {
  const [mediaType, setMediaType] = useState<"video" | "image">("video");
  const currentMedia = sampleMediaContent[mediaType];

  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("resetSection"));
  }, [mediaType]);

  return (
    <div className="min-h-screen">
      <div className="fixed right-4 top-4 z-50 flex gap-2">
        <button
          onClick={() => setMediaType("video")}
          className={`rounded-lg px-4 py-2 ${mediaType === "video"
              ? "bg-white text-black"
              : "border border-white/30 bg-black/50 text-white"
            }`}
        >
          Video
        </button>

        <button
          onClick={() => setMediaType("image")}
          className={`rounded-lg px-4 py-2 ${mediaType === "image"
              ? "bg-white text-black"
              : "border border-white/30 bg-black/50 text-white"
            }`}
        >
          Image
        </button>
      </div>

      <ScrollExpandMedia
        mediaType={mediaType}
        mediaSrc={currentMedia.src}
        posterSrc={mediaType === "video" ? currentMedia.poster : undefined}
        bgImageSrc={currentMedia.background}
        title={currentMedia.title}
        date={currentMedia.date}
        scrollToExpand={currentMedia.scrollToExpand}
      >
        <MediaContent mediaType={mediaType} />
      </ScrollExpandMedia>
    </div>
  );
};

export default Demo;

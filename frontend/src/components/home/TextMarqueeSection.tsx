import TextMarque from '@/components/ui/text-marque';

function TextMarqueeSection() {
  return (
    <section className="overflow-hidden border-y border-[rgba(143,110,22,0.12)] bg-yellow-50 py-14 sm:py-20">
      <div className="mb-8 flex flex-col items-center gap-3 px-6 text-center">
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[#8f6e16]">
          Yusha Taraz
        </span>
        <h2 className="max-w-4xl text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.06em] text-[#171410]">
          Kids shoes, daily comfort, and store details in motion
        </h2>
      </div>

      <div className="space-y-4">
        <TextMarque
          baseVelocity={-1.4}
          clasname="font-bold leading-[90%] tracking-[-0.07em] text-[#171410]"
          delay={250}
        >
          YUSHA SHOES TARAZ • KIDS SHOES • DAILY 09:30–19:30 • AITEKE BI 8A •
        </TextMarque>
        <TextMarque
          baseVelocity={1.4}
          clasname="font-bold leading-[90%] tracking-[-0.07em] text-[#8f6e16]"
          delay={250}
        >
          SAMAL 24 • INSTAGRAM @YUSHA.SHOES.TARAZ • WITH LOVE FOR YOUR CHILDREN •
        </TextMarque>
      </div>
    </section>
  );
}

export default TextMarqueeSection;

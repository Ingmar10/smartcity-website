import type { Metadata } from "next";
import Image from "next/image";
import FreeGameForm from "@/components/free-game/FreeGameForm";

export const metadata: Metadata = {
  title: "Free Game: AI for business owners",
  description:
    "A free starter guide to using AI in a real business. Five lessons and ten prompts you can copy, from an operator who's still learning it too.",
  openGraph: {
    title: "Free Game: AI for business owners",
    description: "Five lessons and ten prompts you can copy. Free.",
    images: ["/og.png"],
  },
};

const inside = [
  ["The five-part prompt", "Why AI gives you garbage, and the five things to tell it."],
  ["Make it ask you first", "One line that stops it from guessing."],
  ["Give it real paperwork", "Why your actual quote beats a clever prompt."],
  ["Lock the rule before the math", "How I got three different answers to one question."],
  ["Catch it being wrong", "A quick check before anything leaves your phone."],
];

export default function FreeGamePage() {
  return (
    <>
      <section className="overflow-hidden bg-[#FFD23F]">
        <div className="container-content grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-[clamp(2.75rem,6.5vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
              AI for people who run boring businesses
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink md:text-xl">
              Five short lessons and ten prompts you can copy. I use them in
              roofing, solar and trucking, and I&apos;m still learning too.
            </p>
            <div className="mt-8 max-w-lg rounded-3xl border-2 border-ink bg-white p-5 shadow-[8px_8px_0_#141019] md:p-7">
              <FreeGameForm />
            </div>
          </div>
          <div className="relative mx-auto hidden h-[580px] w-full max-w-[480px] md:block" aria-hidden>
            {[
              ["04", "left-0 top-10 -rotate-6"],
              ["06", "right-0 top-16 rotate-6"],
              ["02", "left-1/2 top-0 -translate-x-1/2"],
            ].map(([n, pos]) => (
              <Image key={n} src={`/free-game/free-game-${n}-cover.jpg`} alt="" width={1080} height={1920} sizes="300px" priority className={`absolute w-[290px] rounded-3xl border-2 border-ink ${pos}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-content grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <h2 className="display-2">What&apos;s in the guide</h2>
          <ul className="divide-y divide-black/10">
            {inside.map(([t, d]) => (
              <li key={t} className="py-5 first:pt-0">
                <h3 className="text-xl font-bold">{t}</h3>
                <p className="mt-1 text-lg text-subtle">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand text-white">
        <div className="container-content py-20 md:py-28">
          <h2 className="display-2 max-w-3xl">I&apos;m one chapter ahead of you, not ten</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
            I&apos;m Ingmar. I run boring businesses in Florida. I was a beginner
            at this, and now my own company quotes from an app I built with AI. AI
            has also spelled words wrong in my own ads. You get both sides here.
          </p>
        </div>
      </section>
    </>
  );
}

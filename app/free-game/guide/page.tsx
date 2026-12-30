import type { Metadata } from "next";
import CopyPrompt from "@/components/free-game/CopyPrompt";
import CTAButton from "@/components/CTAButton";
import { LESSONS, PROMPTS } from "@/lib/freeGame";

export const metadata: Metadata = {
  title: "The Free Game starter guide",
  description: "Five lessons and ten prompts for using AI in a real business.",
  robots: { index: false, follow: false },
};

export default function GuidePage() {
  return (
    <>
      <section className="bg-brand text-white">
        <div className="container-content py-16 md:py-24">
          <h1 className="display-1 max-w-4xl">The Free Game starter guide</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
            Read one lesson, then try it on something you have to do today.
            Everything here works in Claude, ChatGPT or Gemini. Bookmark this
            page so you can come back.
          </p>
          <nav aria-label="In this guide" className="mt-8 flex flex-wrap gap-3 print:hidden">
            {[["#lessons", "Five lessons"], ["#prompts", "Ten prompts"], ["#keep", "What to keep for yourself"]].map(([h, l]) => (
              <a key={h} href={h} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-[#FFD23F]">{l}</a>
            ))}
          </nav>
        </div>
      </section>

      <section id="lessons" className="container-content max-w-3xl scroll-mt-20 py-16 md:py-24">
        <h2 className="display-2">Five lessons</h2>
        {LESSONS.map((l) => (
          <article key={l.title} className="mt-14">
            <h3 className="text-2xl font-bold md:text-3xl">{l.title}</h3>
            {l.body.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-ink/80">{p}</p>
            ))}
            {l.list && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-ink/80">
                {l.list.map((x) => <li key={x}>{x}</li>)}
              </ul>
            )}
            {l.prompt && <CopyPrompt text={l.prompt} />}
            <p className="mt-5 text-lg font-semibold"><span className="rounded bg-[#FFD23F] px-2 py-0.5">Try it today</span> {l.today}</p>
          </article>
        ))}
      </section>

      <section id="prompts" className="scroll-mt-20 bg-[#E9E0FB]">
        <div className="container-content max-w-3xl py-16 md:py-24">
          <h2 className="display-2">Ten prompts to copy</h2>
          <p className="mt-5 text-lg text-ink/80">Swap anything in [brackets] for your own details.</p>
          {PROMPTS.map((p) => (
            <article key={p.title} className="mt-8 rounded-3xl bg-white p-6 md:p-8">
              <h3 className="text-xl font-bold md:text-2xl">{p.title}</h3>
              <CopyPrompt text={p.text} />
            </article>
          ))}
        </div>
      </section>

      <section id="keep" className="container-content max-w-3xl scroll-mt-20 py-16 md:py-24">
        <h2 className="display-2">What to keep for yourself</h2>
        <ul className="mt-6 list-disc space-y-3 pl-6 text-lg text-ink/80">
          <li>Never paste passwords, Social Security numbers, or bank and card numbers.</li>
          <li>Take out customer names and addresses when the job doesn&apos;t need them.</li>
          <li>You check the final number. Every time.</li>
          <li>You sign. You send. AI doesn&apos;t do either without you looking first.</li>
          <li>For legal, tax or safety questions, use it to get ready for the pro, not to replace one.</li>
        </ul>
      </section>

      <section className="bg-[#FFD23F] print:hidden">
        <div className="container-content py-16 text-center md:py-24">
          <h2 className="display-2">Want this built for your business?</h2>
          <p className="mx-auto mb-8 mt-5 max-w-xl text-lg text-ink">Tell me the one thing that eats your week. I&apos;ll tell you if AI can help, and if it can&apos;t.</p>
          <CTAButton href="/contact">Tell me about it</CTAButton>
        </div>
      </section>
    </>
  );
}

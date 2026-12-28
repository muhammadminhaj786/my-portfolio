import HeroArt from "@/components/art/HeroArt";
import { about, education, now, profile } from "@/data/portfolio";

const stack = ["React", "Next.js", "Node & Express", "MongoDB", "React Native", "TypeScript", "NestJS", "Web3", "AWS"];

export default function Hero() {
  const building = now.items.find((i) => i.label === "Building");
  const facts = [
    { value: `${about.stats[0].value}${about.stats[0].suffix} yrs`, label: "shipping production apps" },
    { value: `${about.stats[2].value}${about.stats[2].suffix}`, label: "projects shipped" },
    { value: `${about.stats[1].value}${about.stats[1].suffix}`, label: "repos on GitHub" },
  ];

  return (
    <>
      <section id="top" className="mx-auto max-w-[1280px] px-6 pt-8 pb-16 md:px-10">
        <div className="flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[1_1_560px]">
            <p className="in mb-3 font-hand text-[34px] text-cobalt">hey, I&apos;m {profile.name}</p>
            <h1 className="font-display text-[clamp(48px,6.2vw,92px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
              <span className="ln">
                <span className="lw">I build web apps</span>
              </span>
              <span className="ln">
                <span className="lw" style={{ animationDelay: "0.12s" }}>
                  that{" "}
                  <span className="relative inline-block">
                    ship
                    <svg
                      aria-hidden
                      viewBox="0 0 220 30"
                      preserveAspectRatio="none"
                      className="absolute -bottom-3.5 left-[-4%] h-6 w-[108%]"
                    >
                      <path
                        className="scribble"
                        d="M4 18 C40 6, 90 4, 130 12 S190 26, 216 10"
                        fill="none"
                        stroke="#F0A31B"
                        strokeWidth="9"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  , scale
                </span>
              </span>
              <span className="ln">
                <span className="lw" style={{ animationDelay: "0.24s" }}>
                  and feel <span className="text-cobalt">good</span> to use.
                </span>
              </span>
            </h1>
            <p className="in d3 mt-9 max-w-[540px] text-xl leading-[1.55] text-muted">
              {profile.role} in {profile.location.split(",")[0]}. {profile.experienceYears} years of shipping production
              apps, SaaS products and AI tools for clients around the world, with clean architecture under the hood and
              care on the surface.
            </p>
            <div className="in d4 mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                data-magnetic
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-md bg-ink px-7 text-[17px] font-semibold text-paper hover:bg-cobalt"
              >
                See the case studies
                <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M9 3v12M4 10l5 5 5-5" />
                </svg>
              </a>
              <a href="#contact" className="inline-flex min-h-11 items-center text-[17px] font-semibold underline decoration-2 underline-offset-[6px]">
                Or just say hello
              </a>
            </div>
          </div>

          <div className="in d2 relative min-w-0 flex-[1_1_440px]">
            <div data-depth="14">
              <HeroArt />
            </div>
            {building && (
              <div data-depth="-24" className="absolute right-2 -bottom-2">
              <div className="drift flex flex-col rounded-lg bg-ink px-4 py-3 text-paper shadow-[4px_4px_0_#F0A31B]">
                <span className="font-hand text-xl text-marigold">now building</span>
                <span className="text-sm font-semibold">{building.text.replace(/, at .*$|\.$/, "")}</span>
              </div>
              </div>
            )}
          </div>
        </div>

        <a href="#projects" className="in d4 mt-14 inline-flex min-h-11 items-center gap-3.5 text-sm font-semibold text-muted">
          <span className="relative inline-block h-9 w-0.5 overflow-hidden bg-line">
            <span className="cue absolute inset-0 block bg-ink" />
          </span>
          Scroll for the work
        </a>
      </section>

      <section aria-label="Quick facts" className="mx-auto max-w-[1280px] px-6 pb-[72px] md:px-10">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] border-t-2 border-ink">
          {facts.map((f) => (
            <div key={f.label} className="pt-6 pr-6">
              <div className="font-display text-[56px] font-extrabold tracking-[-0.03em]">{f.value}</div>
              <div className="mt-1 text-base text-muted">{f.label}</div>
            </div>
          ))}
          <div className="pt-6 pr-6">
            <div className="font-display text-[30px] leading-[1.85] font-extrabold tracking-[-0.03em]">{education.degree.replace("Engineering", "Eng.")}</div>
            <div className="mt-1 text-base text-muted">{education.school}</div>
          </div>
        </div>
      </section>

      <div aria-hidden className="marq-wrap -mx-5 -rotate-[1.2deg] overflow-hidden bg-cobalt py-[22px] whitespace-nowrap text-card">
        <div className="marq inline-flex gap-10 pr-10 font-display text-[40px] font-semibold tracking-[-0.02em]">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="inline-flex gap-10">
              <span>{s}</span>
              <span className="text-marigold">✺</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

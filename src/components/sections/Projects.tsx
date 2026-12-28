import Image from "next/image";
import type { ReactNode } from "react";
import { featuredProjects, profile, projects, type ProjectImage } from "@/data/portfolio";
import { projectImages } from "@/lib/project-images";
import { CartArt, ChatArt, LatinumArt, RepoGrid } from "@/components/art/Covers";
import StackTops from "@/components/ui/StackTops";
import SplitWords from "@/components/motion/SplitWords";

type Theme = { panel: string; label: string; sub: string; link: string; border?: string };

const themes: Theme[] = [
  { panel: "bg-cobalt text-card", label: "text-marigold-light", sub: "text-card/85", link: "text-card" },
  { panel: "bg-marigold text-ink", label: "text-[#1F35A3]", sub: "text-ink", link: "text-ink" },
  { panel: "bg-ink text-paper", label: "text-marigold", sub: "text-soft", link: "text-marigold" },
  { panel: "bg-card text-ink border-2 border-ink", label: "text-cobalt", sub: "text-muted", link: "text-ink" },
];

// One line for the two case studies that come from the project list.
const taglines: Record<string, string> = {
  "Eye Coin": "Rewards that keep eye care patients coming back.",
  iSai: "From a blog post to a narrated video.",
};

const caseStudies = [
  ...featuredProjects.map((p) => ({
    title: p.title,
    kicker: `${p.category}, ${p.year}`,
    summary: p.summary,
    brief: p.problem,
    built: p.solution,
    metrics: p.metrics,
    stack: p.stack,
    live: p.live,
    code: p.code,
    cover: p.images.cover,
    coverAlt: p.images.coverAlt,
    detail: p.images.detail as ProjectImage | undefined,
    detailAlt: p.images.detailAlt,
  })),
  ...projects
    .filter((p) => p.title in taglines && p.image)
    .map((p) => ({
      title: p.title,
      kicker: `${p.category}, ${p.year}`,
      summary: taglines[p.title],
      brief: p.problem ?? "",
      built: p.description,
      metrics: [] as { value: string; label: string }[],
      stack: p.stack,
      live: p.live,
      code: p.code,
      cover: p.image as ProjectImage,
      coverAlt: `${p.title} screenshot`,
      detail: undefined,
      detailAlt: "",
    })),
];

const more = projects.filter((p) => !(p.title in taglines));

function Frame({ src, alt, host }: { src: ProjectImage; alt: string; host: string }) {
  return (
    <div className="overflow-hidden rounded-[10px] border-2 border-ink bg-card shadow-[0_24px_36px_rgba(20,32,26,0.28)]">
      <div className="flex items-center gap-1.5 bg-[#DDE3D9] px-3 py-2">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="mx-auto truncate rounded-full bg-card px-4 py-0.5 text-[11px] text-muted">{host}</span>
      </div>
      <Image src={projectImages[src]} alt={alt} sizes="(min-width: 1024px) 640px, 100vw" className="block h-auto w-full" />
    </div>
  );
}

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");

function CaseStudy({ c, i }: { c: (typeof caseStudies)[number]; i: number }) {
  const t = themes[i % themes.length];
  const linkCls = `inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-[6px] ${t.link}`;
  return (
    <article
      className={`case rounded-[10px] p-7 shadow-[0_-12px_40px_rgba(20,32,26,0.18)] md:p-10 ${t.panel}`}
      style={{ top: 96 + i * 20 }}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12">
        <div className="reveal min-w-0">
          <div className={`flex gap-4 text-sm font-semibold ${t.sub}`}>
            <span>
              {String(i + 1).padStart(2, "0")} / {String(caseStudies.length).padStart(2, "0")}
            </span>
            <span>{c.kicker}</span>
          </div>
          <h3 className="mt-4 mb-3 font-display text-[clamp(44px,5vw,68px)] leading-none font-extrabold tracking-[-0.04em]">{c.title}</h3>
          <p className="text-[22px] leading-[1.4] font-medium">{c.summary}</p>
          {c.metrics.length > 0 && (
            <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              {c.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="font-display text-[32px] leading-none font-extrabold tracking-[-0.03em]">{m.value}</dd>
                  <dd className={`mt-1 text-sm ${t.sub}`} aria-hidden>
                    {m.label}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-5 flex flex-wrap gap-x-6">
            {c.live && (
              <a href={c.live} target="_blank" rel="noopener noreferrer" className={linkCls}>
                Visit {host(c.live)} <span className="arr" aria-hidden>↗</span>
              </a>
            )}
            {c.code && (
              <a href={c.code} target="_blank" rel="noopener noreferrer" className={linkCls}>
                See the code <span className="arr" aria-hidden>↗</span>
              </a>
            )}
          </div>
        </div>
        <div className="reveal shot relative min-w-0">
          <a href={c.live} target="_blank" rel="noopener noreferrer" data-tilt data-cursor="Visit" className="block rounded-[10px]">
            <Frame src={c.cover} alt={c.coverAlt} host={host(c.live)} />
          </a>
          {c.detail && (
            <div className="pointer-events-none absolute -bottom-5 -left-6 hidden w-[42%] -rotate-2 xl:block">
              <Frame src={c.detail} alt={c.detailAlt} host={host(c.live)} />
            </div>
          )}
        </div>
      </div>
      <div className="reveal mt-8 grid gap-6 border-t border-current/20 pt-6 text-[15px] leading-[1.6] md:grid-cols-[1fr_1.4fr_0.8fr]">
        {c.brief && (
          <div>
            <div className={`mb-1 text-sm font-semibold ${t.label}`}>The brief</div>
            {c.brief}
          </div>
        )}
        <div>
          <div className={`mb-1 text-sm font-semibold ${t.label}`}>What I built</div>
          {c.built}
        </div>
        <div>
          <div className={`mb-1 text-sm font-semibold ${t.label}`}>Built with</div>
          <p className={t.sub}>{c.stack.join(" · ")}</p>
        </div>
      </div>
    </article>
  );
}

function Card({ p }: { p: (typeof more)[number] }) {
  const href = p.live || p.code;
  const art: Record<string, { bg: string; node: ReactNode }> = {
    JobConnect: { bg: "bg-sage", node: <ChatArt /> },
    "E-Commerce Store": { bg: "bg-marigold-soft", node: <CartArt /> },
  };
  const cover = p.image ? (
    <div className="cov flex h-[180px] items-start justify-center overflow-hidden bg-cobalt-soft px-6 pt-6">
      <Image src={projectImages[p.image]} alt="" sizes="400px" className="h-auto w-full rounded-t-md border-2 border-b-0 border-ink" />
    </div>
  ) : (
    <div className={`cov flex h-[180px] items-center justify-center overflow-hidden ${art[p.title]?.bg ?? "bg-sage"}`}>{art[p.title]?.node}</div>
  );
  const body = (
    <>
      {cover}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <div className="flex justify-between text-sm text-muted">
          <span>
            {p.year} · {p.category}
          </span>
          {href && (
            <span className="arr text-lg text-ink" aria-hidden>
              ↗
            </span>
          )}
        </div>
        <h4 className="mt-1 font-display text-[26px] font-bold tracking-[-0.02em]">{p.title}</h4>
        <p className="text-[15px] leading-normal text-[#2C3A33]">{p.problem ?? p.description}</p>
        <p className="mt-auto pt-3 text-[13px] text-muted">{p.stack.join(" · ")}</p>
      </div>
    </>
  );
  const cls = "pc flex flex-col overflow-hidden rounded-[10px] border-2 border-ink bg-card";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" data-tilt data-cursor={p.live ? "Visit" : "Code"} className={cls}>
      {body}
    </a>
  ) : (
    <div data-tilt className={cls}>
      {body}
    </div>
  );
}

export default function Projects() {
  const latinum = more.find((p) => p.title === "Latinum");
  const rest = more.filter((p) => p !== latinum);

  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-6 pt-[120px] pb-10 md:px-10">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="inline-block -rotate-2 font-hand text-[30px] text-cobalt">four builds, start to finish</span>
          <h2 className="mt-1 font-display text-[clamp(48px,6.5vw,96px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
            <SplitWords text="Case studies" />
          </h2>
        </div>
        <p className="m-0 max-w-[420px] text-lg leading-[1.6] text-muted">
          What each project set out to do, what I built, and the tools I built it with. Keep scrolling and they stack up.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {caseStudies.map((c, i) => (
          <CaseStudy key={c.title} c={c} i={i} />
        ))}
        <StackTops />
      </div>

      <div className="reveal mt-32 mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <span className="text-[15px] font-semibold text-cobalt">Smaller builds, same care</span>
          <h3 className="mt-1 font-display text-[clamp(36px,4vw,56px)] leading-none font-extrabold tracking-[-0.035em]">
            <SplitWords text="More things I've built" />
          </h3>
        </div>
        <p className="m-0 max-w-[380px] text-[17px] leading-[1.6] text-muted">
          Client sites, clones built to learn, and one wallet that&apos;s still on the workbench.
        </p>
      </div>

      <div className="reveal grid grid-cols-1 gap-5 md:grid-cols-3">
        {latinum && (
          <div data-tilt className="pc flex flex-wrap overflow-hidden rounded-[10px] bg-ink text-paper md:col-span-2">
            <div className="cov flex min-h-60 flex-[1_1_280px] items-end justify-center overflow-hidden bg-ink-2 pt-7">
              <LatinumArt />
            </div>
            <div className="flex flex-[1_1_280px] flex-col gap-3 p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-soft">
                  {latinum.year} · {latinum.category}
                </span>
                <span className="rounded-full bg-marigold px-3 py-1 text-[13px] font-semibold text-ink">In progress</span>
              </div>
              <h4 className="mt-2 font-display text-[38px] font-extrabold tracking-[-0.03em]">{latinum.title}</h4>
              <p className="text-[17px] leading-[1.55] text-soft">{latinum.description} No public link yet.</p>
              <p className="mt-auto pt-4 text-sm text-soft">{latinum.stack.join(" · ")}</p>
            </div>
          </div>
        )}
        {rest.map((p) => (
          <Card key={p.title} p={p} />
        ))}
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          data-tilt
          data-cursor="GitHub"
          className="pc flex flex-wrap items-center justify-between gap-7 rounded-[10px] bg-cobalt p-8 text-card md:col-span-2"
        >
          <div className="flex-[1_1_260px]">
            <span className="text-[15px] font-semibold text-marigold-light">And the rest</span>
            <div className="mt-1 font-display text-[clamp(32px,3.4vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em]">60+ repos on GitHub</div>
            <span className="mt-5 inline-flex items-center gap-2.5 border-b-2 border-marigold pb-1 text-[17px] font-semibold">
              Browse them all <span className="arr" aria-hidden>↗</span>
            </span>
          </div>
          <RepoGrid />
        </a>
      </div>
    </section>
  );
}

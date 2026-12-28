import Image from "next/image";
import avatar from "@/assets/avatar.jpg";
import { about, profile, services } from "@/data/portfolio";
import SplitWords from "@/components/motion/SplitWords";

const icons = [
  <svg key="code" aria-hidden width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#2A45C4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="8" width="32" height="24" rx="3" />
    <path d="M12 18l-4 4 4 4M28 18l4 4-4 4M22 15l-4 14" />
  </svg>,
  <svg key="ai" aria-hidden width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#2A45C4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 30c0-8 4-12 12-12s12 4 12 12" />
    <circle cx="20" cy="11" r="5" />
    <path d="M30 6l2-2M33 12h3M10 6L8 4M7 12H4" />
  </svg>,
];

export default function About() {
  return (
    <section id="about" className="reveal mx-auto flex max-w-[1280px] flex-wrap items-start gap-14 px-6 pt-[120px] pb-10 md:px-10">
      <div className="relative min-w-0 flex-[1_1_340px]">
        <div data-tilt className="rounded">
        <Image
          src={avatar}
          alt={`Portrait of ${profile.name}`}
          sizes="(min-width: 1024px) 420px, 100vw"
          className="aspect-[4/5] w-full -rotate-2 rounded border-[3px] border-ink object-cover"
          priority={false}
        />
        </div>
        <span className="absolute right-[-10px] bottom-6 rotate-[4deg] border-2 border-ink bg-marigold px-4 py-2.5 font-hand text-[26px] font-bold">
          usually with chai
        </span>
      </div>

      <div className="min-w-0 flex-[1.4_1_480px]">
        <h2 className="mb-7 font-display text-[clamp(40px,5vw,64px)] leading-[1.02] font-extrabold tracking-[-0.035em]">
          <SplitWords text="I care about the parts nobody sees, and the parts everybody does." />
        </h2>
        <p className="mb-5 text-[19px] leading-[1.65] text-[#2C3A33]">{about.intro}</p>
        <p className="mb-9 text-[19px] leading-[1.65] text-[#2C3A33]">
          I also teach. At Saylani Mass IT Training I take batches of students from their first HTML tag to full MERN
          apps, which keeps my own fundamentals honest.
        </p>
        <div id="services" className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {services.map((s, i) => (
            <div key={s.title} data-tilt className="rounded border-2 border-ink bg-card p-6">
              {icons[i % icons.length]}
              <h3 className="mt-3 mb-2 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="text-base leading-[1.55] text-[#2C3A33]">{s.intro}</p>
              <ul className="mt-3 space-y-1 text-[15px] text-muted">
                {s.points.map((pt) => (
                  <li key={pt}>· {pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

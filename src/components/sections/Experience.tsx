import { experience, skills } from "@/data/portfolio";
import SplitWords from "@/components/motion/SplitWords";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1280px] px-6 pt-[120px] pb-10 md:px-10">
      <h2 className="reveal mb-10 font-display text-[clamp(44px,5.5vw,76px)] leading-none font-extrabold tracking-[-0.035em]">
        <SplitWords text="Where I've worked" />
      </h2>
      <div className="border-t-2 border-ink">
        {experience.map((e) => (
          <div key={e.company} className="reveal xp flex flex-wrap gap-x-10 gap-y-3 border-b border-line py-8">
            <div className="flex-[0_0_220px] pt-2 text-base font-semibold text-cobalt">{e.period.replace(" to ", " – ")}</div>
            <div className="min-w-0 flex-[1_1_260px]">
              <div className="xp-name font-display text-[28px] font-semibold">{e.company}</div>
              <div className="mt-1 text-base text-muted">{e.role}</div>
            </div>
            <ul className="m-0 min-w-0 flex-[2_1_380px] list-none space-y-2 p-0 text-[17px] leading-[1.6]">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="reveal mt-24 flex flex-wrap gap-10">
        {skills.map((g) => (
          <div key={g.title} className="flex-[1_1_240px]">
            <h3 className="mb-4 font-display text-[22px] font-semibold tracking-[-0.01em]">{g.title}</h3>
            <div className="flex flex-wrap gap-2.5">
              {g.items.map((s) => (
                <span key={s} className="chip rounded-full border-2 border-ink bg-card px-4 py-2 text-[15px] font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

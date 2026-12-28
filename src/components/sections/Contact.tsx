"use client";

import { useState, useSyncExternalStore } from "react";
import { contactTopics, navLinks, profile } from "@/data/portfolio";
import Select from "@/components/ui/Select";
import SplitWords from "@/components/motion/SplitWords";

// Client-only year, so a cached server render never shows last year.
const subscribe = () => () => {};
const getYear = () => String(new Date().getFullYear());
const getServer = () => "";

const field =
  "w-full min-h-12 rounded border-2 border-ink bg-card px-3.5 py-3 text-ink placeholder:text-muted/70 outline-none focus:border-cobalt";
const label = "flex flex-col gap-1.5 text-[15px] font-semibold";

export default function Contact() {
  const year = useSyncExternalStore(subscribe, getYear, getServer);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [topicMissing, setTopicMissing] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // No backend: the form composes an email in the visitor's mail app with everything pre-filled.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const problem = String(data.get("problem") ?? "").trim();
    // The custom dropdown is a hidden input, so the browser's `required` check can't cover it.
    if (!topic) {
      setTopicMissing(true);
      document.getElementById("c-topic")?.focus();
      return;
    }
    const subject = `${topic} from ${name}`;
    const body = `Hi Minhaj,\n\n${problem}\n\nName: ${name}\nEmail: ${email}\nNeed: ${topic}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const links = [
    profile.whatsapp && { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}` },
    { label: "GitHub", href: profile.github },
    profile.linkedin && { label: "LinkedIn", href: profile.linkedin },
    profile.resume && { label: "Résumé", href: profile.resume },
  ].filter((c): c is { label: string; href: string } => Boolean(c));

  return (
    <section id="contact" className="mt-[120px] bg-ink text-paper">
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-14 px-6 pt-28 pb-16 md:px-10">
        <div className="reveal min-w-0 flex-[1.2_1_480px]">
          <svg aria-hidden viewBox="0 0 360 120" className={`mb-6 block h-auto w-[300px] max-w-full overflow-visible ${sent ? "fly" : ""}`}>
            <path className="scribble" d="M10 100 C80 110, 120 40, 190 70 S280 60, 300 40" fill="none" stroke="#F0A31B" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
            <g className="bob plane">
              <path d="M290 44 L350 14 L326 76 L310 56 Z" fill="#F6F7F2" stroke="#E8ECE4" strokeWidth="2" strokeLinejoin="round" />
              <path d="M310 56 L350 14 L300 48 Z" fill="#8FA2F0" />
            </g>
          </svg>
          <h2 className="font-display text-[clamp(48px,6.5vw,92px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
            <SplitWords text="Got a project? Let's build it." />
          </h2>
          <p className="mt-7 mb-8 max-w-[520px] text-[19px] leading-[1.6] text-soft">
            Full stack apps, React Native, Web3, AI features, business sites, or a full time role. Tell me what you&apos;re
            making and I&apos;ll get back to you within a day.
          </p>
          <a href={`mailto:${profile.email}`} data-magnetic className="font-display text-[clamp(22px,2.6vw,34px)] font-semibold break-all text-marigold underline underline-offset-8">
            {profile.email}
          </a>
          <div className="mt-4">
            <button type="button" onClick={copy} className="min-h-11 text-[15px] font-semibold text-soft underline underline-offset-4" aria-live="polite">
              {copied ? "Copied to clipboard" : "Copy email address"}
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-7 text-[17px] font-medium">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-paper hover:text-marigold">
                {l.label} <span className="arr ml-1" aria-hidden>↗</span>
              </a>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2.5 text-[15px] text-soft">
            <span className="inline-block size-2.5 rounded-full bg-[#2E8B57]" />
            {profile.available ? "Open to freelance and full time work" : "Not taking new work right now"}
          </p>
        </div>

        <form onSubmit={submit} className="reveal flex min-w-0 flex-[1_1_400px] flex-col gap-[18px] rounded bg-paper p-8 text-ink">
          <label className={label} htmlFor="c-name">
            Your name
            <input id="c-name" name="name" required autoComplete="name" className={field} />
          </label>
          <label className={label} htmlFor="c-email">
            Email
            <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <div className={label}>
            <label htmlFor="c-topic">What are we making?</label>
            <Select
              id="c-topic"
              name="topic"
              options={contactTopics}
              placeholder="Pick one"
              className={field}
              invalid={topicMissing}
              onChange={() => setTopicMissing(false)}
            />
            {topicMissing && (
              <p role="alert" className="text-sm font-medium text-[#B3261E]">
                Pick what you need so I can reply with the right details.
              </p>
            )}
          </div>
          <label className={label} htmlFor="c-problem">
            Tell me a bit about it
            <textarea id="c-problem" name="problem" required rows={4} className={`${field} resize-y`} />
          </label>
          <button type="submit" className="min-h-[52px] rounded border-2 border-ink bg-marigold p-4 text-[17px] font-semibold hover:bg-[#E8960C]">
            Send it over
          </button>
          <p className="text-sm text-muted" aria-live="polite">
            {sent ? "Your email app should open with everything filled in." : "Opens your email app, pre-filled."}
          </p>
        </form>
      </div>

      <footer className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-4 border-t border-[#3A4A41] px-6 pt-8 pb-10 text-[15px] text-soft md:px-10">
        <span>
          © {year} {profile.name}. Made in {profile.location.split(",")[0]}.
        </span>
        <nav aria-label="Footer" className="flex flex-wrap gap-5">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-marigold">
              {l.label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}

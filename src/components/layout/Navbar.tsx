"use client";

import { useState } from "react";
import { navLinks, profile } from "@/data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header data-hide className="sticky top-0 z-50 border-b border-soft bg-paper">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-6 py-3.5 md:px-10">
        <a href="#top" className="font-display text-[28px] font-extrabold tracking-[-0.03em]">
          minhaj<span className="text-cobalt">.</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 text-base font-medium md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-cobalt">
              {l.label}
            </a>
          ))}
          <a
            href={profile.resume}
            className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-5 hover:bg-ink hover:text-paper"
          >
            Résumé
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink px-4 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-soft px-6 pb-6 md:hidden">
          <ul className="flex flex-col">
            {[...navLinks, { label: "Résumé", href: profile.resume }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-soft py-4 font-display text-2xl font-semibold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

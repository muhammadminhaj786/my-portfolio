"use client";

import { useEffect } from "react";

// All pointer and scroll driven motion in one place. Nothing runs for visitors who ask for reduced motion.
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("motion");
    const fine = window.matchMedia("(pointer: fine)").matches;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window | Element, e: K | string, f: (ev: never) => void) => {
      t.addEventListener(e, f as EventListener, { passive: true });
      off.push(() => t.removeEventListener(e, f as EventListener));
    };

    // Scroll progress, header hide on scroll down, and stacking depth for case studies.
    const bar = document.getElementById("scroll-progress");
    const header = document.querySelector<HTMLElement>("header[data-hide]");
    const cases = Array.from(document.querySelectorAll<HTMLElement>(".case"));
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        if (header) header.dataset.hidden = y > 400 && y > lastY + 4 ? "true" : y < lastY - 4 || y < 400 ? "false" : header.dataset.hidden;
        lastY = y;
        cases.forEach((el, i) => {
          const next = cases[i + 1];
          if (!next || getComputedStyle(el).position !== "sticky") {
            el.style.setProperty("--depth", "0");
            return;
          }
          const a = el.getBoundingClientRect();
          const b = next.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
          el.style.setProperty("--depth", p.toFixed(3));
        });
        ticking = false;
      });
    };
    on(window, "scroll", onScroll);
    on(window, "resize", onScroll);
    onScroll();

    // Active link in the menu follows the section on screen.
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("nav[aria-label='Main'] a[href^='#']"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((l) => {
            if (l.getAttribute("href") === `#${en.target.id}`) l.setAttribute("aria-current", "true");
            else l.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["about", "services", "experience", "projects", "contact"].forEach((id) => {
      const s = document.getElementById(id);
      if (s) io.observe(s);
    });
    off.push(() => io.disconnect());

    // Headings whose words rise in one after another.
    const wordIo = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            wordIo.unobserve(en.target);
          }
        }),
      { threshold: 0.4 },
    );
    document.querySelectorAll(".split").forEach((el) => wordIo.observe(el));
    off.push(() => wordIo.disconnect());

    if (!fine) return () => off.forEach((f) => f());

    // Cards tilt toward the pointer.
    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
      });
      on(el, "pointerleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });

    // Buttons lean toward the pointer.
    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      on(el, "pointerleave", () => {
        el.style.transform = "";
      });
    });

    // Hero layers drift with the pointer at different depths.
    const hero = document.getElementById("top");
    const layers = Array.from(document.querySelectorAll<HTMLElement | SVGElement>("[data-depth]"));
    if (hero && layers.length) {
      on(hero, "pointermove", (e: PointerEvent) => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          const d = Number(l.dataset.depth);
          l.style.transform = `translate(${(x * d).toFixed(1)}px, ${(y * d).toFixed(1)}px)`;
        });
      });
      on(hero, "pointerleave", () => layers.forEach((l) => (l.style.transform = "")));
    }

    // A small cursor label over things you can open.
    const dot = document.getElementById("cursor");
    if (dot) {
      let tx = 0, ty = 0, cx = 0, cy = 0, frame = 0;
      const loop = () => {
        cx += (tx - cx) * 0.2;
        cy += (ty - cy) * 0.2;
        dot.style.transform = `translate(${cx}px, ${cy}px)`;
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
      off.push(() => cancelAnimationFrame(frame));
      on(window, "pointermove", (e: PointerEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
        dot.dataset.on = target ? "true" : "false";
        const label = dot.querySelector("span");
        if (label && target) label.textContent = target.dataset.cursor ?? "";
      });
    }

    return () => off.forEach((f) => f());
  }, []);

  return (
    <>
      <div id="scroll-progress" aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left scale-x-0 bg-cobalt" />
      <div id="cursor" aria-hidden className="cursor-label pointer-events-none fixed top-0 left-0 z-[80]" data-on="false">
        <span />
      </div>
    </>
  );
}

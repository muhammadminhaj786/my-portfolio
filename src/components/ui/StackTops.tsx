"use client";

import { useEffect } from "react";

// Each case study panel sticks only once its whole height has been on screen,
// so a tall panel never gets covered before its bottom has been read.
export default function StackTops() {
  useEffect(() => {
    const set = () => {
      document.querySelectorAll<HTMLElement>(".case").forEach((el, i) => {
        const preferred = 96 + i * 20;
        const fit = window.innerHeight - el.offsetHeight - 24;
        el.style.top = `${Math.min(preferred, fit)}px`;
      });
    };
    set();
    const ro = new ResizeObserver(set);
    document.querySelectorAll(".case").forEach((el) => ro.observe(el));
    window.addEventListener("resize", set);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", set);
    };
  }, []);
  return null;
}

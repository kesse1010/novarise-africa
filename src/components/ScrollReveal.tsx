"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Item = { el: HTMLElement; delay: number };

function isRow(el: HTMLElement) {
  const cls = el.className;
  if (typeof cls !== "string") return false;
  const layout = /\bgrid\b/.test(cls) || /\bflex-wrap\b/.test(cls);
  const hasBg = /\bbg-/.test(cls);
  return layout && !hasBg && el.children.length > 1;
}

function collectItems(container: HTMLElement): Item[] {
  const items: Item[] = [];

  const addRow = (row: HTMLElement) => {
    Array.from(row.children).forEach((child, i) => {
      if (child instanceof HTMLElement) {
        items.push({ el: child, delay: Math.min(i, 5) * 90 });
      }
    });
  };

  if (isRow(container)) {
    addRow(container);
    return items;
  }

  Array.from(container.children).forEach((child) => {
    if (!(child instanceof HTMLElement)) return;
    if (isRow(child)) {
      addRow(child);
    } else {
      items.push({ el: child, delay: 0 });
    }
  });

  return items;
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Skip the first section of every page: that is the hero, which animates on its own.
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section")).slice(1);

    const items: Item[] = [];
    sections.forEach((section) => {
      Array.from(section.children).forEach((child) => {
        if (child instanceof HTMLElement && child.tagName === "DIV" && !child.className.includes("absolute")) {
          items.push(...collectItems(child));
        }
      });
    });

    const timers: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.classList.add("reveal-in");

          // Remove the helper classes once the animation is done so hover effects are unaffected.
          const t = window.setTimeout(() => {
            el.classList.remove("reveal", "reveal-in");
            el.style.removeProperty("--reveal-delay");
          }, 1400);
          timers.push(t);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach(({ el, delay }) => {
      el.style.setProperty("--reveal-delay", delay + "ms");
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      items.forEach(({ el }) => {
        el.classList.remove("reveal", "reveal-in");
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
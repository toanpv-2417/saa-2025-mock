"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { TargetIcon } from "@/components/ui/icons";

interface AwardCategoryNavProps {
  label: string;
  items: { slug: string; label: string }[];
}

const SCROLL_LOCK_FALLBACK_MS = 1200;

export function AwardCategoryNav({ label, items }: AwardCategoryNavProps) {
  const [activeSlug, setActiveSlug] = useState(items[0]?.slug ?? "");
  const scrollLockRef = useRef(false);

  useEffect(() => {
    const fromHash = decodeURIComponent(window.location.hash.slice(1));
    if (items.some((item) => item.slug === fromHash)) {
      document.getElementById(fromHash)?.scrollIntoView({ block: "start" });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollLockRef.current) return;
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSlug(visible.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    items.forEach((item) => {
      const section = document.getElementById(item.slug);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [items]);

  function handleClick(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    const target = document.getElementById(slug);
    if (!target) return;
    event.preventDefault();
    setActiveSlug(slug);
    scrollLockRef.current = true;
    const release = () => {
      scrollLockRef.current = false;
    };
    window.addEventListener("scrollend", release, { once: true });
    window.setTimeout(release, SCROLL_LOCK_FALLBACK_MS);
    window.history.replaceState(null, "", `#${slug}`);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <nav
      aria-label={label}
      className="sticky top-20 z-10 -mx-4 overflow-x-auto bg-page/90 px-4 backdrop-blur-sm md:-mx-12 md:px-12 lg:top-[104px] lg:mx-0 lg:w-[178px] lg:shrink-0 lg:self-start lg:overflow-visible lg:bg-transparent lg:px-0 lg:backdrop-blur-none"
    >
      <ul className="flex gap-2 lg:flex-col lg:gap-4">
        {items.map((item) => {
          const active = item.slug === activeSlug;
          return (
            <li key={item.slug} className="shrink-0">
              <a
                href={`#${item.slug}`}
                aria-current={active ? "true" : undefined}
                onClick={(event) => handleClick(event, item.slug)}
                className={`inline-flex items-center gap-1 p-4 text-sm leading-5 font-bold tracking-[0.25px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:whitespace-pre-line ${
                  active ? "border-b border-gold text-gold text-shadow-gold" : "rounded text-white hover:bg-gold/10"
                }`}
              >
                <TargetIcon className="size-6 shrink-0" />
                <span className="text-left">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

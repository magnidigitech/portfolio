"use client";

import { useEffect } from "react";

export function ScrollEnhancements() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Scroll progress bar fallback when animation-timeline: scroll() is unsupported
    const progressEl = document.getElementById("scroll-progress");
    const supportsScrollTimeline = CSS.supports("animation-timeline", "scroll()");
    let handleScroll: (() => void) | null = null;

    if (progressEl && !supportsScrollTimeline && !prefersReducedMotion) {
      let ticking = false;
      handleScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;
          const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
          progressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
          ticking = false;
        });
      };
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
    }

    // 2. Scroll 3D reveal fallback when animation-timeline: view() is unsupported
    const supportsViewTimeline = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)"
    );
    let revealObserver: IntersectionObserver | null = null;

    if (!supportsViewTimeline && !prefersReducedMotion) {
      const revealEls = document.querySelectorAll<HTMLElement>(".scroll-3d-reveal");
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-reveal", "visible");
              revealObserver?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.setAttribute("data-reveal", "visible");
        } else {
          el.setAttribute("data-reveal", "pending");
          revealObserver?.observe(el);
        }
      });
    }

    // 3. Scrollspy aria-current sync + fallback for browsers without scroll-target-group
    const supportsScrollTargetGroup = CSS.supports("scroll-target-group: auto");
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".site-menu a")
    );
    let spyObserver: IntersectionObserver | null = null;
    let syncAriaCurrent: (() => void) | null = null;

    if (supportsScrollTargetGroup) {
      syncAriaCurrent = () => {
        const currentLink = document.querySelector(".site-menu a:target-current");
        navLinks.forEach((link) => {
          if (link === currentLink) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
    } else {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section[id]")
      );
      spyObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("target-current", isActive);
                if (isActive) {
                  link.setAttribute("aria-current", "true");
                } else {
                  link.removeAttribute("aria-current");
                }
              });
            }
          }
        },
        { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
      );
      sections.forEach((sec) => spyObserver?.observe(sec));
    }

    return () => {
      if (handleScroll) window.removeEventListener("scroll", handleScroll);
      revealObserver?.disconnect();
      spyObserver?.disconnect();
      if (syncAriaCurrent) {
        document.removeEventListener("scrollend", syncAriaCurrent);
      }
    };
  }, []);

  return (
    <div
      id="scroll-progress"
      className="scroll-progress-bar"
      aria-hidden="true"
    />
  );
}

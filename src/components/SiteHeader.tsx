"use client";

import { useEffect, useRef } from "react";
import { Menu } from "lucide-react";
import { navigationItems } from "@/data/portfolio";

export function SiteHeader({ isSubpage = false }: { isSubpage?: boolean }) {
  const headerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("@oddbird/popover-polyfill");
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastWideWidth = 0;

    const updateLayout = () => {
      const wasWide = header.classList.contains("is-wide");
      const currentWidth = header.getBoundingClientRect().width;

      if (!wasWide && currentWidth <= lastWideWidth && lastWideWidth > 0) {
        return;
      }

      const wasOpen = !wasWide && menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth;

      if (fitsInline) {
        lastWideWidth = currentWidth;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen) {
          try {
            (menu as HTMLElement & { showPopover?: () => void }).showPopover?.();
          } catch {
            // Ignore if popover API is mid-transition
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    updateLayout();

    const ro = new ResizeObserver(() => {
      updateLayout();
    });
    ro.observe(header);
    ro.observe(menu);

    return () => ro.disconnect();
  }, []);

  const handleLinkClick = () => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;
    if (!header.classList.contains("is-wide") && menu.matches(":popover-open")) {
      try {
        (menu as HTMLElement & { hidePopover?: () => void }).hidePopover?.();
      } catch {
        // Ignore if already closed
      }
    }
  };

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="header-inner">
        <a
          href="#home"
          className="font-display inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#202020] no-underline"
        >
          <span>
            VVG<span className="text-[#2455ff]">.</span>
          </span>
          <span className="hidden text-xs font-medium text-[#616161] sm:inline">
            Venkata Vivek Ghanta
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            {...({
              popoverTarget: "site-menu",
              popoverTargetAction: "toggle",
            } as Record<string, string>)}
            aria-controls="site-menu"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            {...({ popover: "auto" } as Record<string, string>)}
          >
            {navigationItems.map((item) => (
              <li key={item.id}>
                <a
                  href={isSubpage ? `/${item.href}` : item.href}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

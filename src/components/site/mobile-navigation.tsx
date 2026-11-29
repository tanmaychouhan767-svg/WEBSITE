"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

type MobileNavigationProps = {
  links: ReadonlyArray<{ href: string; label: string }>;
  children: ReactNode;
};

export function MobileNavigation({ links, children }: MobileNavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  return (
    <>
      <div className={open ? "navlinks open" : "navlinks"} id="navlinks">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={href === pathname ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </div>
      {children}
      <button
        className="menu"
        type="button"
        ref={menuButton}
        aria-controls="navlinks"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
      >
        Menu
      </button>
    </>
  );
}

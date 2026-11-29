"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type MobileNavigationProps = {
  links: ReadonlyArray<{ href: string; label: string }>;
  children: ReactNode;
};

export function MobileNavigation({ links, children }: MobileNavigationProps) {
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
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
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

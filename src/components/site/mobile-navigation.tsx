"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function MobileNavigation({ links }: { links: readonly { href: string; label: string }[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      if (event.target instanceof Node && !panel.current?.contains(event.target) && !button.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <>
      <button className="menu" type="button" ref={button} aria-controls="navlinks"
        aria-expanded={open} aria-label={open ? "Close menu" : "Menu"} onClick={() => setOpen(!open)}>
        <span>Menu</span>
        <span className="menu-icon" aria-hidden="true">{open ? "×" : "≡"}</span>
      </button>
      <div ref={panel} className={open ? "navlinks open" : "navlinks"} id="navlinks"
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== button.current) setOpen(false);
        }}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={href === pathname || pathname.startsWith(href + "/") ? "page" : undefined}
            onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </div>
    </>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function JourneyMap({ children }: { children: ReactNode }) {
  const map = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = map.current;
    const path = element?.querySelector(".journey-vertical .journey-progress");
    if (!element || !path) return;
    const steps = Array.from(element.querySelectorAll(".process li"));
    const mobile = window.matchMedia("(max-width: 720px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    function update() {
      frame = 0;
      if (!element || !path) return;
      if (!mobile.matches) {
        path.removeAttribute("stroke-dashoffset");
        element.removeAttribute("data-motion");
        steps.forEach((step) => step.removeAttribute("data-arrived"));
        return;
      }
      const bounds = element.getBoundingClientRect();
      const trigger = window.innerHeight * .73;
      const progress = Math.min(1, Math.max(0, (trigger - bounds.top) / bounds.height));
      element.dataset.motion = "active";
      path.setAttribute("stroke-dashoffset", String(1 - progress));
      steps.forEach((step) => step.toggleAttribute("data-arrived", step.getBoundingClientRect().top <= trigger));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mobile.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mobile.removeEventListener("change", schedule);
    };
  }, []);

  return <div className="journey-map" ref={map}>{children}</div>;
}

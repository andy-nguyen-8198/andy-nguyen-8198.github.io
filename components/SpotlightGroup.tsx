"use client";

/** Tells every `.lit` card inside where the pointer is, so light spills across neighbours. */
export function SpotlightGroup({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`spotlight ${className}`}
      onPointerMove={(e) => {
        for (const card of e.currentTarget.querySelectorAll<HTMLElement>(".lit")) {
          const box = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - box.left}px`);
          card.style.setProperty("--my", `${e.clientY - box.top}px`);
        }
      }}
    >
      {children}
    </div>
  );
}

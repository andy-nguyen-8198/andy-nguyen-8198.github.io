"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { github, linkedin } from "@/content/site";

const items = [
  { label: "Home", href: "#top", icon: "M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" },
  { label: "Experience", href: "#work", icon: "M9 7V5.5A1.5 1.5 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V7M4 8.500A1.500 1.500 0 0 1 5.500 7h13A1.500 1.500 0 0 1 20 8.500v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 17.500zM4 12.500h16" },
  { label: "Projects", href: "#projects", icon: "M4 5h7v8H4zM13 5h7v5h-7zM13 12h7v7h-7zM4 15h7v4H4z" },
  { label: "Writing", href: "#writing", icon: "M5 19l1-4L16.500 4.500a1.800 1.800 0 0 1 2.600 0l.4.4a1.800 1.800 0 0 1 0 2.600L9 18zM14.500 6.500l3 3" },
];

function Item({ mouseX, label, href, active, external, children }: { mouseX: MotionValue<number>; label: string; href: string; active?: boolean; external?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const near = useTransform(mouseX, (x) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box || reduced || !Number.isFinite(x)) return 0;
    return Math.max(0, 1 - Math.abs(x - box.left - box.width / 2) / 110);
  });
  const size = useSpring(useTransform(near, [0, 1], [46, 66]), { stiffness: 320, damping: 24, mass: 0.4 });
  return (
    <motion.li ref={ref} style={{ width: size, height: size }} className="group relative">
      <a
        href={href}
        aria-label={label}
        aria-current={active ? "true" : undefined}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className={`grid h-full w-full place-items-center rounded-full transition-colors ${active ? "bg-ember text-bg" : "bg-white/5 text-ink hover:bg-white/12"}`}
      >
        {children}
      </a>
      <span aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-sm font-medium leading-5 text-bg opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:hidden">{label}</span>
    </motion.li>
  );
}

export function Dock({ hasWriting }: { hasWriting: boolean }) {
  const mouseX = useMotionValue(Infinity);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setActive(e.target.id); },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  return (
    <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex justify-center">
      <ul
        onPointerMove={(e) => { if (e.pointerType === "mouse") mouseX.set(e.clientX); }}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex h-16 items-end gap-2 rounded-full border border-white/10 bg-[#141826]/80 p-2 shadow-[0_12px_40px_rgb(0_0_0/0.55)] backdrop-blur-xl max-[379px]:gap-1 max-[379px]:px-1.5"
      >
        {items.filter((it) => hasWriting || it.href !== "#writing").map((it) => (
          <Item key={it.href} mouseX={mouseX} label={it.label} href={it.href} active={`#${active}` === it.href}>
            <svg viewBox="0 0 24 24" className="size-[45%]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={it.icon} /></svg>
          </Item>
        ))}
        <li aria-hidden="true" className="mx-1 h-8 w-px self-center bg-white/15 max-[379px]:mx-0" />
        <Item mouseX={mouseX} label="GitHub" href={github} external>
          <svg viewBox="0 0 16 16" className="size-[45%]" fill="currentColor" aria-hidden="true"><path d="M8 0C3.580 0 0 3.580 0 8c0 3.540 2.290 6.530 5.470 7.590.4.070.550-.170.550-.380 0-.190-.010-.820-.010-1.490-2.010.370-2.530-.490-2.690-.940-.090-.230-.480-.940-.820-1.130-.280-.150-.680-.520-.010-.530.630-.010 1.080.580 1.230.820.720 1.210 1.870.870 2.330.660.070-.520.280-.870.510-1.070-1.780-.200-3.640-.890-3.640-3.950 0-.870.310-1.590.820-2.150-.080-.200-.360-1.020.080-2.120 0 0 .670-.210 2.200.820.640-.180 1.320-.270 2-.270s1.360.090 2 .270c1.530-1.040 2.200-.820 2.200-.820.440 1.100.160 1.920.080 2.120.510.560.820 1.270.820 2.150 0 3.070-1.870 3.750-3.650 3.950.290.250.540.730.540 1.480 0 1.070-.010 1.930-.010 2.200 0 .210.150.460.550.380A8.010 8.010 0 0 0 16 8c0-4.420-3.580-8-8-8z" /></svg>
        </Item>
        <Item mouseX={mouseX} label="LinkedIn" href={linkedin} external>
          <svg viewBox="0 0 24 24" className="size-[45%]" fill="currentColor" aria-hidden="true"><path d="M3 9h4v12H3zM5 2.800a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM9.500 9h3.800v1.700c.6-1 1.900-2 3.900-2 3.700 0 4.800 2.300 4.800 5.700V21h-4v-5.900c0-1.700-.4-3-2.100-3-1.800 0-2.400 1.300-2.400 3V21h-4z" /></svg>
        </Item>
      </ul>
    </nav>
  );
}

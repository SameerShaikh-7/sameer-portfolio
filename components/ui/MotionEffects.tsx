"use client";

import { ReactNode, useEffect } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

const TILT = 'main section .grid > div[class*="rounded-2xl"]';

/**
 * Site-wide motion layer. Wrap the page with it:
 *  - scroll progress bar
 *  - staggered scroll reveal for section headers / cards / timeline items
 *  - 3D tilt + mint spotlight on cards (mouse devices only)
 *  - magnetic CTA buttons (mouse devices only)
 *  - count-up for the About stats
 * Everything is skipped when the user prefers reduced motion.
 */
export default function MotionEffects({ children }: { children: ReactNode }) {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const undo: (() => void)[] = [];

        /* ---- 1. Scroll reveal (Hero + About animate themselves, so skip them) ---- */
        const targets: { el: HTMLElement; delay: number }[] = [];
        document.querySelectorAll<HTMLElement>("main section").forEach((section, i) => {
            if (i < 2) return;
            const c = section.firstElementChild as HTMLElement | null;
            if (!c) return;
            const groups: Element[][] = [[c.firstElementChild as Element]];
            c.querySelectorAll(".grid, .space-y-space-xl").forEach((g) => groups.push(Array.from(g.children)));
            groups.forEach((g) =>
                g.forEach((el, n) => {
                    if (el) targets.push({ el: el as HTMLElement, delay: n * 90 });
                })
            );
        });
        targets.forEach(({ el, delay }) => {
            el.classList.add("rv");
            el.style.transitionDelay = `${delay}ms`;
        });
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (!e.isIntersecting) return;
                    const el = e.target as HTMLElement;
                    io.unobserve(el);
                    el.classList.add("in");
                    // hand control back to Tailwind hover styles once revealed
                    setTimeout(() => {
                        el.classList.remove("rv", "in");
                        el.style.transitionDelay = "";
                    }, 1300 + parseInt(el.style.transitionDelay || "0"));
                }),
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        );
        targets.forEach(({ el }) => io.observe(el));
        undo.push(() => {
            io.disconnect();
            targets.forEach(({ el }) => {
                el.classList.remove("rv", "in");
                el.style.transitionDelay = "";
            });
        });

        /* ---- 2. Card tilt + spotlight ---- */
        if (fine) {
            document.querySelectorAll<HTMLElement>(TILT).forEach((el) => {
                el.classList.add("tilt");
                const move = (e: PointerEvent) => {
                    const r = el.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width;
                    const y = (e.clientY - r.top) / r.height;
                    el.style.setProperty("--mx", `${x * 100}%`);
                    el.style.setProperty("--my", `${y * 100}%`);
                    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg)`;
                };
                const leave = () => (el.style.transform = "");
                el.addEventListener("pointermove", move);
                el.addEventListener("pointerleave", leave);
                undo.push(() => {
                    el.removeEventListener("pointermove", move);
                    el.removeEventListener("pointerleave", leave);
                    el.classList.remove("tilt");
                    el.style.transform = "";
                });
            });
        }

        /* ---- 3. Count-up for About stats ---- */
        document.querySelectorAll<HTMLElement>('#about [class*="grid-cols-2"] > div > span:first-child').forEach((el) => {
            const node = el.firstChild;
            const m = node?.nodeValue?.match(/^(\d+)(.*)$/);
            if (!node || !m) return;
            const [, num, suffix] = m;
            const end = parseInt(num);
            node.nodeValue = `0${suffix}`;
            let raf = 0;
            const cio = new IntersectionObserver(([e]) => {
                if (!e.isIntersecting) return;
                cio.disconnect();
                const t0 = performance.now();
                const tick = (t: number) => {
                    const p = Math.min((t - t0) / 1600, 1);
                    const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
                    node.nodeValue = `${Math.round(end * eased)}${suffix}`;
                    if (p < 1) raf = requestAnimationFrame(tick);
                };
                raf = requestAnimationFrame(tick);
            }, { threshold: 0.6 });
            cio.observe(el);
            undo.push(() => {
                cio.disconnect();
                cancelAnimationFrame(raf);
                node.nodeValue = `${num}${suffix}`;
            });
        });

        return () => undo.forEach((fn) => fn());
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <motion.div
                aria-hidden
                style={{ scaleX }}
                className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[#059669]"
            />
            {children}
        </MotionConfig>
    );
}
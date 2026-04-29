import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Aperture, Box, Fingerprint, Layers, Maximize2, MoveDownRight, Zap } from "lucide-react";

import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const SplitTextReveal = ({ text, className = "" }: { text: string; className?: string }) => {
  const elRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const chars = el.querySelectorAll(".split-char");
    gsap.fromTo(
      chars,
      { opacity: 0, y: 100, rotateX: -90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        stagger: 0.02,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      },
    );
  }, []);

  return (
    <div ref={elRef} className={cn("perspective-[1000px]", className)}>
      {text.split("").map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="split-char inline-block origin-bottom will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
};

function DimensionsHero({ title = "SPATIAL", subtitle = "RE-ENGINEERING" }) {
  const containerRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-dim-canvas text-dim-ink"
    >
      <div ref={bgRef} className="absolute inset-0 opacity-70">
        <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dim-line" />
        <div className="absolute left-1/2 top-1/2 h-[45vmin] w-[45vmin] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-dim-line" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--dim-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--dim-grid)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col justify-between px-6 py-7 md:px-12 md:py-10">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.42em] text-dim-muted md:text-xs">
          <span>Uilora System Initialized</span>
          <span>Scroll_Engaged</span>
        </div>

        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start">
          <h1 className="font-mono text-[18vw] font-black uppercase leading-[0.75] tracking-[-0.08em] text-dim-ink md:text-[16vw]">
            <SplitTextReveal text={title} />
            <SplitTextReveal text={subtitle} className="pl-[6vw] text-dim-haze" />
          </h1>
        </div>

        <div className="grid gap-8 pb-8 md:grid-cols-[1fr_430px_1fr] md:items-end">
          <div className="hidden h-px bg-dim-line md:block" />
          <p className="max-w-md font-mono text-xs uppercase leading-6 tracking-[0.18em] text-dim-muted md:text-sm">
            Breaking the traditional constraints of web design. Enter a multidimensional canvas
            where geometry dictates logic in the Uilora library.
          </p>
          <div className="flex justify-start md:justify-end">
            <MoveDownRight className="h-16 w-16 animate-pulse text-dim-ink" strokeWidth={1} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ParallaxMasonry({ images }: { images: string[] }) {
  const container = useRef<HTMLElement | null>(null);
  const col1 = useRef<HTMLDivElement | null>(null);
  const col2 = useRef<HTMLDivElement | null>(null);
  const col3 = useRef<HTMLDivElement | null>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(col1.current, {
        y: -150,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(col2.current, {
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(col3.current, {
        y: -250,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="relative bg-dim-paper px-5 py-28 text-dim-paper-ink md:px-12 md:py-40"
    >
      <div className="mb-14 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-dim-paper-muted">
          01 — Structural Shift
        </div>
        <h2 className="font-mono text-[14vw] font-black uppercase leading-[0.82] tracking-[-0.08em] md:text-[9vw]">
          Vertical <br /> Parallax
        </h2>
      </div>

      <div className="grid h-[145vh] grid-cols-3 gap-3 overflow-hidden md:gap-6">
        <div ref={col1} className="flex flex-col gap-3 pt-36 md:gap-6">
          <img
            src={images[0]}
            alt="Structural module one"
            className="aspect-[3/4] w-full rounded-[2rem] object-cover grayscale"
          />
          <img
            src={images[1]}
            alt="Structural module two"
            className="aspect-square w-full rounded-[2rem] object-cover grayscale"
          />
        </div>
        <div ref={col2} className="flex flex-col gap-3 md:gap-6">
          <img
            src={images[2]}
            alt="Structural module three"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover grayscale"
          />
          <div className="flex aspect-[3/4] items-center justify-center rounded-[2rem] bg-dim-canvas p-6 text-center text-dim-ink md:p-10">
            <p className="font-mono text-xl uppercase leading-tight tracking-[-0.05em] md:text-4xl">
              “Structure is not geometry.
              <br /> It is music frozen in space.”
            </p>
          </div>
        </div>
        <div ref={col3} className="flex flex-col gap-3 pt-60 md:gap-6">
          <img
            src={images[3]}
            alt="Structural module four"
            className="aspect-square w-full rounded-[2rem] object-cover grayscale"
          />
          <img
            src={images[4]}
            alt="Structural module five"
            className="aspect-[3/4] w-full rounded-[2rem] object-cover grayscale"
          />
        </div>
      </div>
    </section>
  );
}

function DimensionShifter({ statement }: { statement: string }) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".h-item");
      const scrollTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => `+=${sectionRef.current?.offsetWidth ?? 0}`,
        },
      });

      gsap.from(".slide-2-text", {
        opacity: 0,
        y: 100,
        filter: "blur(10px)",
        duration: 1,
        scrollTrigger: {
          trigger: ".slide-2",
          containerAnimation: scrollTween,
          start: "left 70%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".slide-3-el", {
        opacity: 0,
        x: 100,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
          trigger: ".slide-3",
          containerAnimation: scrollTween,
          start: "left 70%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".slide-4-text", {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: ".slide-4",
          containerAnimation: scrollTween,
          start: "left 70%",
          toggleActions: "play none none reverse",
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={triggerRef}
      className="relative h-screen overflow-hidden bg-dim-canvas text-dim-ink"
    >
      <div ref={sectionRef} className="flex h-screen w-[400vw] flex-nowrap">
        <div className="h-item flex h-screen w-screen shrink-0 items-center justify-center px-6">
          <div className="text-center">
            <p className="mb-8 font-mono text-xs uppercase tracking-[0.45em] text-dim-muted">
              Axis Shift Detected
            </p>
            <h2 className="font-mono text-[17vw] font-black uppercase leading-none tracking-[-0.08em]">
              HORIZON X
            </h2>
          </div>
        </div>

        <div className="h-item slide-2 flex h-screen w-screen shrink-0 items-center justify-center px-6">
          <p className="slide-2-text max-w-5xl text-center font-mono text-4xl font-black uppercase leading-[0.95] tracking-[-0.07em] md:text-8xl">
            {statement}
          </p>
        </div>

        <div className="h-item slide-3 flex h-screen w-screen shrink-0 items-center justify-center px-6">
          <div className="grid w-full max-w-6xl gap-8 md:grid-cols-2 md:items-center">
            <h2 className="slide-3-el font-mono text-[18vw] font-black uppercase leading-[0.78] tracking-[-0.08em] md:text-[10vw]">
              New <br /> Logic
            </h2>
            <div className="slide-3-el border-l border-dim-line pl-8">
              <p className="max-w-md font-mono text-sm uppercase leading-7 tracking-[0.16em] text-dim-muted md:text-base">
                By hijacking the vertical scroll and mapping it to the X-axis, we force the user to
                slow down and consume the narrative exactly as we intended holding true to
                Uilora&apos;s ideals.
              </p>
            </div>
          </div>
        </div>

        <div className="h-item slide-4 flex h-screen w-screen shrink-0 items-center justify-center px-6">
          <h2 className="slide-4-text font-mono text-[18vw] font-black uppercase leading-none tracking-[-0.08em] text-dim-haze">
            Re-Assemble
          </h2>
        </div>
      </div>
    </section>
  );
}

function ExplodingBento({ images }: { images: string[] }) {
  const container = useRef<HTMLElement | null>(null);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bento-item", {
        y: 150,
        scale: 0.8,
        rotationX: 45,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="bg-dim-paper px-5 py-28 text-dim-paper-ink md:px-12 md:py-40"
    >
      <div className="mb-10 flex items-end justify-between gap-8">
        <h2 className="font-mono text-[13vw] font-black uppercase leading-[0.82] tracking-[-0.08em] md:text-[8vw]">
          Component
          <br />
          Geometry
        </h2>
        <p className="hidden font-mono text-xs uppercase tracking-[0.35em] text-dim-paper-muted md:block">
          Modular
        </p>
      </div>

      <div className="grid min-h-[900px] auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-6 md:gap-5">
        <div className="bento-item group relative col-span-2 row-span-3 overflow-hidden rounded-[2rem] bg-dim-canvas md:col-span-3">
          <img
            src={images[0]}
            alt="Main module"
            className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-dim-scrim" />
          <div className="absolute bottom-6 left-6 font-mono text-3xl font-black uppercase tracking-[-0.05em] text-dim-ink">
            Main Module
          </div>
        </div>

        <div className="bento-item col-span-2 row-span-1 flex flex-col justify-between rounded-[2rem] bg-dim-accent p-6 text-dim-accent-ink md:col-span-1">
          <Zap className="h-8 w-8" />
          <p className="font-mono text-xl font-black uppercase tracking-[-0.04em]">Energy</p>
        </div>

        <div className="bento-item col-span-2 row-span-3 flex flex-col justify-between overflow-hidden rounded-[2rem] bg-dim-canvas p-6 text-dim-ink md:col-span-2">
          <div className="flex items-center justify-between">
            <Maximize2 className="h-8 w-8" />
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-dim-muted">
              AXIS Z
            </span>
          </div>
          <p className="font-mono text-sm uppercase leading-6 tracking-[0.16em] text-dim-muted">
            Vertical integration of modular design systems across spatial planes.
          </p>
        </div>

        <div className="bento-item col-span-2 row-span-1 flex flex-col justify-between rounded-[2rem] border border-dim-paper-line p-6 md:col-span-1">
          <Box className="h-8 w-8" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-dim-paper-muted">
              Uilora Asset
            </p>
            <p className="font-mono text-xl font-black uppercase tracking-[-0.04em]">CORE.UI</p>
          </div>
        </div>

        <div className="bento-item col-span-2 row-span-2 grid overflow-hidden rounded-[2rem] bg-dim-neutral md:col-span-3 md:grid-cols-2">
          <img
            src={images[1]}
            alt="Stacked layer asset"
            className="h-full w-full object-cover grayscale"
          />
          <div className="flex flex-col justify-between p-6 text-dim-paper-ink">
            <Layers className="h-8 w-8" />
            <div>
              <h3 className="font-mono text-3xl font-black uppercase tracking-[-0.05em]">
                Stacked Layers
              </h3>
              <p className="mt-3 font-mono text-xs uppercase leading-5 tracking-[0.14em] text-dim-paper-muted">
                Depth perception through aggressive Z-index manipulation.
              </p>
            </div>
          </div>
        </div>

        <div className="bento-item col-span-1 row-span-1 flex items-center justify-center rounded-[2rem] bg-dim-canvas text-dim-ink">
          <Aperture className="h-10 w-10" />
        </div>

        <div className="bento-item col-span-1 row-span-1 flex items-center justify-center rounded-[2rem] bg-dim-paper-ink text-dim-paper">
          <Fingerprint className="h-10 w-10" />
        </div>
      </div>
    </section>
  );
}

function InfiniteCards({ images }: { images: string[] }) {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section className="overflow-hidden bg-dim-canvas py-28 text-dim-ink md:py-40">
      <h2 className="mb-12 px-5 font-mono text-[14vw] font-black uppercase leading-none tracking-[-0.08em] md:px-12 md:text-[9vw]">
        Endless Loop
      </h2>
      <div className="flex w-max animate-marquee gap-4 px-5 md:gap-8 md:px-12">
        {[...images, ...images].map((img, i) => (
          <button
            key={`${img}-${i}`}
            onClick={() => setSelectedImg(img)}
            className="group relative aspect-[4/5] w-[300px] shrink-0 cursor-pointer overflow-hidden rounded-[2rem] border border-dim-line text-left outline-none transition duration-500 hover:-translate-y-3 focus-visible:ring-2 focus-visible:ring-dim-ink md:w-[450px]"
          >
            <img
              src={img}
              alt={`Archive asset ${i.toString().padStart(3, "0")}`}
              className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-dim-card-overlay" />
            <div className="absolute left-6 top-6 font-mono text-xs uppercase tracking-[0.28em] text-dim-ink">
              ARCHIVE_{i.toString().padStart(3, "0")}
            </div>
            <div className="absolute bottom-6 right-6 rounded-full border border-dim-line px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] text-dim-ink backdrop-blur-md">
              View Data
            </div>
          </button>
        ))}
      </div>

      {selectedImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dim-modal p-5 backdrop-blur-xl"
          onClick={() => setSelectedImg(null)}
        >
          <div
            className="grid max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-dim-paper text-dim-paper-ink md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImg}
              alt="Classified archive asset"
              className="h-[45vh] w-full object-cover grayscale md:h-full"
            />
            <div className="flex flex-col justify-between p-7 md:p-10">
              <button
                onClick={() => setSelectedImg(null)}
                className="self-end font-mono text-xs uppercase tracking-[0.22em] text-dim-paper-muted transition hover:text-dim-paper-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dim-paper-ink"
              >
                Close X
              </button>
              <div>
                <h3 className="font-mono text-5xl font-black uppercase leading-none tracking-[-0.07em] md:text-7xl">
                  Classified Asset
                </h3>
                <p className="mt-6 font-mono text-sm uppercase leading-6 tracking-[0.14em] text-dim-paper-muted">
                  This asset has been pulled from the Uilora Component Library archives. It
                  represents the structural integrity of our design system.
                </p>
                <div className="mt-8 border-t border-dim-paper-line pt-6 font-mono text-xs uppercase leading-6 tracking-[0.2em] text-dim-paper-muted">
                  DIMENSIONS: 4000x3000
                  <br />
                  RENDER: 8K NATIVE
                  <br />
                  STATUS: SECURE
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function EnhancedFooter() {
  return (
    <footer className="relative overflow-hidden bg-dim-paper px-5 py-20 text-dim-paper-ink md:px-12 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-dim-paper-line" />
      <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:items-end">
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-dim-paper-muted">
          Transmission Ended
        </div>
        <a
          href="#top"
          className="font-mono text-[18vw] font-black uppercase leading-[0.78] tracking-[-0.08em] transition hover:tracking-[-0.06em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dim-paper-ink md:text-[10vw]"
        >
          Return <br /> Home
        </a>
      </div>
      <div className="mt-16 flex gap-8 font-mono text-xs uppercase tracking-[0.28em] text-dim-paper-muted">
        <span>Privacy</span>
        <span>Terms</span>
        <span>System Log</span>
      </div>
    </footer>
  );
}

export interface DimensionsProps {
  heroTitle?: string;
  heroSubtitle?: string;
  shifterStatement?: string;
  images?: string[];
}

export default function DimensionsPage({
  heroTitle = "SPATIAL",
  heroSubtitle = "RE-ENGINEERING",
  shifterStatement = "We abandon the static vertical scroll to explore narrative through physical space and controlled pacing.",
  images = [
    "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1000&auto=format&fit=crop",
  ],
}: DimensionsProps = {}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-hidden bg-dim-canvas font-mono text-dim-ink selection:bg-dim-ink selection:text-dim-canvas"
    >
      <nav className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-5 py-5 font-mono text-[10px] uppercase tracking-[0.42em] text-dim-ink mix-blend-difference md:px-8">
        <span>DIMENSIONS</span>
        <span>SYS.V1</span>
      </nav>

      <DimensionsHero title={heroTitle} subtitle={heroSubtitle} />
      <ParallaxMasonry images={images} />
      <DimensionShifter statement={shifterStatement} />
      <ExplodingBento images={images} />
      <InfiniteCards images={images} />
      <EnhancedFooter />
    </div>
  );
}

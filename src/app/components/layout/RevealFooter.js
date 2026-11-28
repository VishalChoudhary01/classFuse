"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import { LuLinkedin } from "react-icons/lu";
import BrandInfo from "@/app/components/UI/BrandInfo";
import Logo from "@/app/components/UI/Logo";

const fragments = ["JSX", "props", "hooks", "expressions", "className"];
const footerHeight = "h-[clamp(520px,82svh,640px)] sm:h-[560px] lg:h-[520px]";

export default function RevealFooter() {
  const revealRef = useRef(null);
  const stageRef = useRef(null);
  const chipRefs = useRef([]);
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const reduceMotion = !mounted || prefersReducedMotion;

  useEffect(() => {
    if (!mounted || prefersReducedMotion || !revealRef.current || !stageRef.current) return;

    let cancelled = false;
    let observer;
    let resizeObserver;
    let frameId = null;
    let engine = null;
    let Matter = null;
    let bodies = [];
    let floor;
    let leftWall;
    let rightWall;
    let visibilityHandler;
    let started = false;
    let startTimeout = null;
    let previousWidth = 0;

    const restoreStaticChips = () => {
      chipRefs.current.forEach((node) => {
        if (!node) return;
        node.style.opacity = "1";
        node.style.transition = "";
        node.style.transform = "";
        node.style.width = "";
      });
    };

    const cleanup = () => {
      if (startTimeout !== null) window.clearTimeout(startTimeout);
      if (frameId !== null) cancelAnimationFrame(frameId);
      if (visibilityHandler) document.removeEventListener("visibilitychange", visibilityHandler);
      if (resizeObserver) resizeObserver.disconnect();
      if (Matter && engine) {
        Matter.Composite.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
      engine = null;
      bodies = [];
    };

    const start = async () => {
      if (started || cancelled) return;
      started = true;

      try {
        const imported = await import("matter-js");
        if (cancelled) return;
        Matter = imported.default || imported;
        const { Engine, Bodies, Body, Composite } = Matter;
        const stage = stageRef.current;
        if (!stage) return;

        const width = stage.clientWidth;
        const height = stage.clientHeight;
        if (!width || !height) {
          started = false;
          restoreStaticChips();
          return;
        }
        previousWidth = width;

        engine = Engine.create({ enableSleeping: true });
        engine.gravity.x = 0;
        engine.gravity.y = 0.95;
        engine.gravity.scale = 0.001;

        // A deliberately oversized floor avoids rebuilding its vertices on resize.
        floor = Bodies.rectangle(width / 2, height - 7, width + 2000, 18, {
          isStatic: true,
          friction: 0.92,
          restitution: 0.04,
        });
        leftWall = Bodies.rectangle(-18, height / 2, 36, height * 3, { isStatic: true });
        rightWall = Bodies.rectangle(width + 18, height / 2, 36, height * 3, { isStatic: true });

        const nodes = chipRefs.current;
        const count = nodes.length;
        const gap = Math.min(6, Math.max(3, width / 60));
        const widths = nodes.map((node) => (node ? node.offsetWidth : 64));
        const totalWidth = widths.reduce((sum, value) => sum + value, 0) + gap * (count - 1);
        let cursor = (width - totalWidth) / 2;

        bodies = nodes.map((node, index) => {
          const chipWidth = widths[index];
          const chipHeight = node ? node.offsetHeight : 28;
          const x = cursor + chipWidth / 2;
          cursor += chipWidth + gap;
          const body = Bodies.rectangle(x, -chipHeight / 2 - 14 - index * 18, chipWidth, chipHeight, {
            chamfer: { radius: chipHeight / 2 },
            friction: 0.86,
            frictionStatic: 0.95,
            frictionAir: 0.045,
            restitution: 0.08,
            density: 0.0016,
            sleepThreshold: 45,
          });
          body.plugin = { node, chipWidth, chipHeight };
          if (node) {
            node.style.width = chipWidth + "px";
            node.style.transition = "opacity 360ms ease";
            node.style.opacity = "1";
          }
          return body;
        });

        Composite.add(engine.world, [floor, leftWall, rightWall, ...bodies]);

        const renderPositions = () => {
          bodies.forEach((body) => {
            const node = body.plugin.node;
            if (!node) return;
            const data = body.plugin;
            node.style.transform =
              "translate3d(" +
              (body.position.x - data.chipWidth / 2) +
              "px, " +
              (body.position.y - data.chipHeight / 2) +
              "px, 0) rotate(" +
              body.angle +
              "rad)";
          });
        };

        let frameCount = 0;
        let previousTime = 0;
        const tick = (time) => {
          if (cancelled || !engine) return;
          if (document.hidden) {
            frameId = null;
            return;
          }

          const elapsed = previousTime ? time - previousTime : 16.667;
          const delta = Math.min(16.667, Math.max(1, elapsed));
          previousTime = time;
          Engine.update(engine, delta);
          renderPositions();
          frameCount += 1;

          if ((frameCount > 42 && bodies.every((body) => body.isSleeping)) || frameCount >= 180) {
            bodies.forEach((body) => {
              Body.setStatic(body, true);
              Matter.Sleeping.set(body, true);
            });
            renderPositions();
            frameId = null;
            return;
          }
          frameId = requestAnimationFrame(tick);
        };

        visibilityHandler = () => {
          if (!document.hidden && frameId === null && frameCount < 180) {
            previousTime = 0;
            frameId = requestAnimationFrame(tick);
          }
        };
        document.addEventListener("visibilitychange", visibilityHandler);

        resizeObserver = new ResizeObserver(() => {
          if (!engine || !stageRef.current) return;
          const nextWidth = stageRef.current.clientWidth;
          const nextHeight = stageRef.current.clientHeight;
          if (!nextWidth || !nextHeight) return;

          Body.setPosition(floor, { x: nextWidth / 2, y: nextHeight - 7 });
          Body.setPosition(leftWall, { x: -18, y: nextHeight / 2 });
          Body.setPosition(rightWall, { x: nextWidth + 18, y: nextHeight / 2 });

          // Re-center the settled fragments as the available footer width changes.
          const nextGap = Math.min(6, Math.max(3, nextWidth / 60));
          const total = bodies.reduce((sum, body) => sum + body.plugin.chipWidth, 0) + nextGap * (bodies.length - 1);
          let nextCursor = Math.max(0, (nextWidth - total) / 2);
          bodies.forEach((body) => {
            const { chipWidth, chipHeight } = body.plugin;
            const x = nextCursor + chipWidth / 2;
            nextCursor += chipWidth + nextGap;
            Body.setPosition(body, {
              x: Math.max(chipWidth / 2 + 2, Math.min(nextWidth - chipWidth / 2 - 2, x)),
              y: Math.min(body.position.y, nextHeight - chipHeight / 2 - 7),
            });
          });
          previousWidth = nextWidth;
          renderPositions();
        });
        resizeObserver.observe(stage);
        frameId = requestAnimationFrame(tick);
      } catch {
        restoreStaticChips();
      }
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startTimeout = window.setTimeout(() => {
          startTimeout = null;
          start();
        }, 450);
      },
      { rootMargin: "0px 0px 120px 0px", threshold: 0 },
    );
    observer.observe(revealRef.current);

    return () => {
      cancelled = true;
      observer?.disconnect();
      cleanup();
    };
  }, [mounted, prefersReducedMotion]);

  return (
    <>
      <div ref={revealRef} aria-hidden="true" className={"pointer-events-none -z-10 " + footerHeight} />

      <footer id="footer" className={"fixed inset-x-0 bottom-0 z-0 overflow-hidden bg-[#0B0D0A] text-white " + footerHeight}>
        <FooterBackground />

        <div className="landing-container relative z-10 flex h-full flex-col pb-[calc(12px+env(safe-area-inset-bottom))] pt-5 sm:pb-8 sm:pt-9 lg:pb-9 lg:pt-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.1fr_0.9fr] sm:gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div className="min-w-0">
              <motion.a
                href="/"
                aria-label="ClassFuse home"
                whileHover={reduceMotion ? undefined : { x: 2 }}
                className="group inline-flex min-w-0 items-center gap-2.5"
              >
                <motion.span
                  whileHover={reduceMotion ? undefined : { scale: 1.05, rotate: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="relative flex shrink-0 items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full bg-brand-lime/8 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <Logo className="h-5 w-10 md:h-5 md:w-12" />
                </motion.span>
                <BrandInfo variant="inverse" />
              </motion.a>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="mt-3 max-w-[620px] text-[27px] font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:mt-6 sm:text-[34px] lg:text-[40px]">
                  Make the next component easier to read.
                </h2>
                <p className="mt-2 max-w-[490px] text-[11px] leading-[1.55] text-white/45 sm:mt-3 sm:text-[13px] sm:leading-6">
                  Format complete JSX and TSX components. Keep the logic, props and expressions that make them yours.
                </p>
                <motion.a
                  href="/tool"
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="mt-3 inline-flex min-h-9 items-center justify-center gap-2 rounded-md bg-brand-lime px-4 text-[11px] font-semibold text-[#11150D] transition-colors hover:bg-brand-lime/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime sm:mt-4 sm:min-h-10"
                >
                  Format a component
                  <FiArrowUpRight aria-hidden="true" className="text-sm" />
                </motion.a>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:justify-self-end sm:gap-10 lg:gap-16">
              <FooterColumn
                title="Explore"
                reduceMotion={reduceMotion}
                links={[
                  { label: "Formatter", href: "/tool" },
                  { label: "How it works", href: "/#workflow" },
                  { label: "Capabilities", href: "/#capabilities" },
                  { label: "Component demo", href: "/#component-demo" },
                  { label: "Source preservation", href: "/#preservation" },
                  { label: "FAQ", href: "/#faq" },
                ]}
              />
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/30 sm:text-[11px]">Connect</p>
                <div className="mt-3 flex flex-col items-start gap-3 sm:mt-4">
                  <FooterExternalLink
                    href="https://www.linkedin.com/in/vishal-kumar-choudhary-frontend-developer/"
                    icon={<LuLinkedin />}
                    reduceMotion={reduceMotion}
                  >
                    LinkedIn
                  </FooterExternalLink>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-3 sm:pt-7">
            <p className="mb-2 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white/35 sm:mb-3 sm:text-[10px]">
              Every part stays yours.
            </p>

            <div ref={stageRef} aria-hidden="true" className="relative h-[52px] overflow-hidden sm:h-[82px]">
              {fragments.map((fragment, index) => (
                <span
                  key={fragment}
                  ref={(node) => {
                    chipRefs.current[index] = node;
                  }}
                  className={
                    "inline-flex h-[28px] items-center justify-center whitespace-nowrap rounded-full border border-brand-lime/20 bg-[#171D13] px-1.5 font-mono text-[8px] font-medium tracking-[0.01em] text-brand-lime shadow-[0_5px_18px_rgba(0,0,0,0.18)] sm:h-[30px] sm:px-3 sm:text-[10px] " +
                    (reduceMotion ? "relative mr-2 mt-3" : "absolute left-0 top-0 opacity-0")
                  }
                  style={reduceMotion ? undefined : { willChange: "transform" }}
                >
                  {fragment}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-2 sm:pt-4">
              <p className="font-mono text-[9px] leading-4 tracking-[0.04em] text-white/40 sm:text-[10px]">
                © {new Date().getFullYear()} ClassFuse. Built for component workflows.
              </p>
              <div className="flex items-center gap-2 font-mono text-[9px] leading-4 text-white/40 sm:text-[10px]">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand-green shadow-[0_0_8px_rgba(97,197,59,0.22)]" />
                <span>Readable components. Intact behavior.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function FooterColumn({ title, links, reduceMotion }) {
  return (
    <div>
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/30 sm:text-[11px]">{title}</p>
      <nav aria-label={title} className="mt-3 flex flex-col items-start gap-2 sm:mt-4 sm:gap-3">
        {links.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            whileHover={reduceMotion ? undefined : { x: 3 }}
            transition={{ duration: 0.15 }}
            className="group inline-flex items-center gap-1.5 text-[10px] font-medium text-white/50 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:underline sm:text-[11px]"
          >
            {link.label}
            <FiArrowUpRight aria-hidden="true" className="text-[10px] opacity-0 transition-opacity group-hover:opacity-50 group-focus-visible:opacity-50" />
          </motion.a>
        ))}
      </nav>
    </div>
  );
}

function FooterExternalLink({ href, icon, children, reduceMotion }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      whileHover={reduceMotion ? undefined : { x: 3 }}
      transition={{ duration: 0.15 }}
      className="group inline-flex items-center gap-1.5 text-[10px] font-medium text-white/50 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:underline sm:text-[11px]"
    >
      <span className="text-[13px] text-white/35 transition-colors group-hover:text-brand-lime">{icon}</span>
      {children}
      <FiArrowUpRight aria-hidden="true" className="text-[10px] opacity-0 transition-opacity group-hover:opacity-50 group-focus-visible:opacity-50" />
    </motion.a>
  );
}

function FooterBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-[18%] bottom-[-48%] size-[420px] rounded-full bg-brand-lime/[0.055] blur-[150px] sm:size-[520px]" />
      <div className="absolute -right-[18%] top-[-48%] size-[420px] rounded-full bg-brand-yellow/[0.035] blur-[150px] sm:size-[520px]" />
    </div>
  );
}

"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { FiMessageSquare } from "react-icons/fi";
import SectionTitle from "../../presentation/SectionTitle";

export default function TestimonialsSection() {
  const [items, setItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTestimonials() {
      try {
        const response = await fetch("/api/testimonials", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          return;
        }

        const result = await response.json();

        setItems(Array.isArray(result.items) ? result.items : []);
      } catch (error) {
        if (error?.name !== "AbortError") {
          // Public testimonials are optional; keep the homepage usable.
          setItems([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoaded(true);
        }
      }
    }

    loadTestimonials();

    return () => controller.abort();
  }, []);

  if (!isLoaded || items.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="workspace-page relative isolate overflow-hidden border-t border-border bg-background py-24 dark:border-dark-border dark:bg-dark-background sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] top-[8%] h-[380px] w-[380px] rounded-full bg-brand-green/[0.045] blur-[110px] dark:bg-brand-green/[0.035]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] bottom-[5%] h-[320px] w-[320px] rounded-full bg-brand-lime/[0.035] blur-[100px] dark:bg-brand-lime/[0.025]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
          <SectionTitle title="Community feedback" titleNum="05" />

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[780px] text-[38px] font-semibold leading-[1.02] tracking-[-0.05em] text-foreground dark:text-dark-foreground sm:text-[48px] lg:text-[56px] xl:text-[62px]"
            >
              A cleaner workflow.
              <span className="mt-1 block text-foreground-muted dark:text-dark-foreground-muted">
                In developers&apos; own words.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 max-w-[620px] text-[14px] leading-7 text-foreground-muted dark:text-dark-foreground-muted sm:text-[15px]"
            >
              Feedback from developers using ClassFuse to keep their Tailwind
              classNames clean and ready for the next step.
            </motion.p>
          </div>
        </div>

        <div
          className={`mt-14 grid grid-cols-1 gap-4 lg:mt-20 ${
            items.length === 1
              ? "mx-auto max-w-[760px]"
              : items.length === 2
                ? "mx-auto max-w-[1080px] md:grid-cols-2"
                : "md:grid-cols-2 xl:grid-cols-3"
          }`}
        >
          {items.map((item, index) => {
            const name = item.name || "ClassFuse user";
            const initials = name
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase())
              .join("");

            const attributionDetails = [item.role, item.company].filter(
              Boolean,
            );

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.08, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex min-h-[245px] flex-col overflow-hidden rounded-[18px] border border-editor-border bg-editor p-5 shadow-[0_16px_50px_rgba(24,33,22,0.035),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm dark:border-dark-border dark:bg-dark-surface dark:shadow-none sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-editor-border-success bg-editor-surface-success text-editor-success dark:border-dark-border dark:bg-white/[0.025] dark:text-brand-lime">
                    <FiMessageSquare
                      aria-hidden="true"
                      className="text-[15px]"
                    />
                  </span>

                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle">
                    COMMUNITY / {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-5 flex-1">
                  <span
                    aria-hidden="true"
                    className="font-serif text-[38px] leading-none text-editor-success dark:text-brand-lime"
                  >
                    &ldquo;
                  </span>

                  <p className="whitespace-pre-wrap break-words text-[13px] leading-[1.9] text-foreground-secondary dark:text-dark-foreground-secondary sm:text-[14px]">
                    {item.content}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-editor-border pt-4 dark:border-dark-border">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-editor-border-success bg-editor-surface-success font-mono text-[10px] font-semibold text-editor-success dark:border-[#405638] dark:bg-[#182516] dark:text-brand-lime">
                    {initials || "CF"}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-foreground dark:text-dark-foreground">
                      {name}
                    </p>

                    {attributionDetails.length > 0 && (
                      <p className="mt-0.5 truncate text-[9px] text-foreground-muted dark:text-dark-foreground-muted">
                        {attributionDetails.join(" · ")}
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.9 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6 }}
          className="mt-12 h-px origin-center bg-linear-to-r from-transparent via-border to-transparent dark:via-dark-border"
        />
      </div>
    </section>
  );
}

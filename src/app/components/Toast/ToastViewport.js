"use client";

import { AnimatePresence } from "motion/react";

import ToastItem from "./ToastItem";

export default function ToastViewport({ toasts = [], onDismiss }) {
  if (!toasts.length) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-[100] w-[min(360px,calc(100vw-24px))] -translate-y-1/2 sm:right-5">
      <ol
        aria-label="Notifications"
        aria-live="polite"
        aria-relevant="additions removals"
        className="flex max-h-[calc(100dvh-32px)] flex-col gap-2.5 overflow-y-auto overscroll-contain py-1 pr-1"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastItem
              key={toast.id}
              toast={toast}
              onDismiss={onDismiss}
            />
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}

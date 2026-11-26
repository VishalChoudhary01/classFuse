"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const MonacoEditor = dynamic(() => import("./MonacoEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[350px] w-full items-center justify-center bg-editor text-[11px] text-editor-text-muted dark:bg-dark-editor dark:text-dark-editor-text-muted">
      Loading editor...
    </div>
  ),
});

export default function CodeEditor({
  value = "",
  onChange,
  parser = "jsx",
  readOnly = false,
  placeholder = "",
  ariaLabel = "Code editor",
  autoFocus = false,
  onClickCopy,
  topInset = 0,
  className = "",
}) {
  const { resolvedTheme } = useTheme();
  const editorId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [isMobile, setIsMobile] = useState(null);
  const showMobileTextarea = isMobile === true;
  const showDesktopMonaco = isMobile === false;
  const editorRef = useRef(null);
  const textareaRef = useRef(null);
  const pointerRef = useRef(null);
  const skipClickCopyRef = useRef(false);
  const clickCopyTimerRef = useRef(null);
  const skipResetTimerRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateDevice = () => setIsMobile(mediaQuery.matches);

    updateDevice();
    mediaQuery.addEventListener("change", updateDevice);

    return () => mediaQuery.removeEventListener("change", updateDevice);
  }, []);

  useEffect(() => {
    if (!autoFocus || !isMobile || readOnly) return undefined;

    const frameId = window.requestAnimationFrame(() => {
      textareaRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [autoFocus, isMobile, readOnly]);

  useEffect(() => {
    return () => {
      if (clickCopyTimerRef.current) {
        clearTimeout(clickCopyTimerRef.current);
      }
      if (skipResetTimerRef.current) {
        clearTimeout(skipResetTimerRef.current);
      }
    };
  }, []);

  const getSelectionSnapshot = useCallback(() => {
    const editor = editorRef.current;

    if (editor) {
      const selection = editor.getSelection();
      const model = editor.getModel();

      if (!selection || !model) {
        return { key: "", text: "" };
      }

      return {
        key: [
          selection.startLineNumber,
          selection.startColumn,
          selection.endLineNumber,
          selection.endColumn,
        ].join(":"),
        text: model.getValueInRange(selection),
      };
    }

    const textarea = textareaRef.current;

    if (textarea) {
      const start = textarea.selectionStart ?? 0;
      const end = textarea.selectionEnd ?? start;

      return {
        key: `${start}:${end}`,
        text: textarea.value.slice(start, end),
      };
    }

    return { key: "", text: "" };
  }, []);

  const handlePointerDown = useCallback(
    (event) => {
      if (
        !onClickCopy ||
        (event.pointerType === "mouse" && event.button !== 0)
      ) {
        return;
      }

      if (clickCopyTimerRef.current) {
        clearTimeout(clickCopyTimerRef.current);
        clickCopyTimerRef.current = null;
      }
      if (skipResetTimerRef.current) {
        clearTimeout(skipResetTimerRef.current);
        skipResetTimerRef.current = null;
      }

      skipClickCopyRef.current = false;
      pointerRef.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        moved: false,
        selection: getSelectionSnapshot(),
      };
    },
    [getSelectionSnapshot, onClickCopy],
  );

  const handlePointerMove = useCallback((event) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;

    if (Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 4) {
      pointer.moved = true;
    }
  }, []);

  const handlePointerUp = useCallback(
    (event) => {
      const pointer = pointerRef.current;
      if (!pointer || pointer.pointerId !== event.pointerId) return;

      const nextSelection = getSelectionSnapshot();
      const selectionChanged = nextSelection.key !== pointer.selection.key;
      const createdSelection =
        selectionChanged && nextSelection.text.length > 0;

      skipClickCopyRef.current = pointer.moved || createdSelection;
      pointerRef.current = null;

      if (skipResetTimerRef.current) {
        clearTimeout(skipResetTimerRef.current);
      }
      skipResetTimerRef.current = setTimeout(() => {
        skipClickCopyRef.current = false;
        skipResetTimerRef.current = null;
      }, 120);
    },
    [getSelectionSnapshot],
  );

  const handlePointerCancel = useCallback(() => {
    pointerRef.current = null;
    skipClickCopyRef.current = false;

    if (clickCopyTimerRef.current) {
      clearTimeout(clickCopyTimerRef.current);
      clickCopyTimerRef.current = null;
    }
    if (skipResetTimerRef.current) {
      clearTimeout(skipResetTimerRef.current);
      skipResetTimerRef.current = null;
    }
  }, []);

  const handleClick = useCallback(
    (event) => {
      if (!onClickCopy) return;

      if (skipClickCopyRef.current) {
        skipClickCopyRef.current = false;
        if (skipResetTimerRef.current) {
          clearTimeout(skipResetTimerRef.current);
          skipResetTimerRef.current = null;
        }
        return;
      }

      // A short delay lets the second click become a word selection.
      if (event.detail > 1) {
        if (clickCopyTimerRef.current) {
          clearTimeout(clickCopyTimerRef.current);
          clickCopyTimerRef.current = null;
        }
        return;
      }

      if (clickCopyTimerRef.current) {
        clearTimeout(clickCopyTimerRef.current);
      }
      clickCopyTimerRef.current = setTimeout(() => {
        clickCopyTimerRef.current = null;
        onClickCopy();
      }, 350);
    },
    [onClickCopy],
  );

  const handleKeyDown = useCallback(
    (event) => {
      if (
        readOnly &&
        onClickCopy &&
        (event.key === "Enter" || event.key === " ") &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey
      ) {
        event.preventDefault();
        onClickCopy();
      }
    },
    [onClickCopy, readOnly],
  );

  const language = parser === "tsx" ? "typescript" : "javascript";
  const modelExtension = parser === "tsx" ? "tsx" : "jsx";
  const modelPath = `file:///classfuse/${editorId}/source.${modelExtension}`;
  const editorTheme =
    resolvedTheme === "dark" ? "classfuse-dark" : "classfuse-light";

  return (
    <section
      data-lenis-prevent
      aria-label={ariaLabel}
      onPointerDown={onClickCopy ? handlePointerDown : undefined}
      onPointerMove={onClickCopy ? handlePointerMove : undefined}
      onPointerUp={onClickCopy ? handlePointerUp : undefined}
      onPointerCancel={onClickCopy ? handlePointerCancel : undefined}
      onClick={onClickCopy ? handleClick : undefined}
      onKeyDown={onClickCopy ? handleKeyDown : undefined}
      className={`relative h-full min-h-[350px] w-full flex-1 overflow-hidden bg-editor dark:bg-dark-editor ${className}`}
    >
      {showMobileTextarea
        ? <textarea
            ref={textareaRef}
            data-lenis-prevent
            value={value}
            onChange={(event) => onChange?.(event.target.value)}
            readOnly={readOnly}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-label={ariaLabel}
            placeholder={placeholder}
            style={topInset > 0 ? { paddingTop: 12 + topInset } : undefined}
            className="classfuse-scrollbar h-full min-h-[350px] w-full resize-none bg-transparent px-5 py-3 font-mono text-[13.5px] leading-7 tracking-[-0.01em] text-editor-text outline-none selection:bg-brand-lime/20 placeholder:text-[11px] placeholder:leading-6 placeholder:text-editor-text-muted sm:placeholder:text-[12px] sm:placeholder:leading-[1.65] lg:placeholder:text-[13.5px] lg:placeholder:leading-7 dark:text-dark-editor-text dark:selection:bg-brand-lime/15 dark:placeholder:text-dark-editor-text-muted"
          />
        : showDesktopMonaco
          ? <MonacoEditor
              value={value}
              onChange={onChange}
              language={language}
              path={modelPath}
              theme={editorTheme}
              readOnly={readOnly}
              autoFocus={autoFocus}
              ariaLabel={ariaLabel}
              showLineNumbers
              topInset={topInset}
              onMount={(editor) => {
                editorRef.current = editor;
              }}
            />
          : <div
              aria-hidden="true"
              className="h-full min-h-[350px] w-full animate-pulse bg-editor dark:bg-dark-editor"
            />}

      {showDesktopMonaco && !value && placeholder && (
        <pre
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 m-0 overflow-hidden whitespace-pre-wrap break-words p-5 font-mono text-[11px] leading-6 tracking-[-0.01em] text-editor-text-muted/80 select-none sm:text-[12px] sm:leading-[1.65] lg:text-[13.5px] lg:leading-7 dark:text-dark-editor-text-muted/80"
        >
          {placeholder}
        </pre>
      )}
    </section>
  );
}

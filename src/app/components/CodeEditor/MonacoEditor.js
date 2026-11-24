"use client";

import Editor, { loader } from "@monaco-editor/react";
import { useCallback } from "react";

const MONACO_VERSION = "0.57.0";

loader.config({
  paths: {
    vs: `https://cdn.jsdelivr.net/npm/monaco-editor@${MONACO_VERSION}/min/vs`,
  },
});

const LIGHT_THEME = {
  base: "vs",
  inherit: true,
  rules: [
    { token: "comment", foreground: "6B7A63", fontStyle: "italic" },
    { token: "keyword", foreground: "8A4AA4" },
    { token: "string", foreground: "527B35" },
    { token: "number", foreground: "98661D" },
    { token: "tag", foreground: "286E8D" },
    { token: "attribute.name", foreground: "8A5C1D" },
    { token: "type.identifier", foreground: "426E76" },
    { token: "delimiter", foreground: "4D5947" },
  ],
  colors: {
    "editor.background": "#E9EDE7",
    "editor.foreground": "#293426",
    "editorLineNumber.foreground": "#879480",
    "editorLineNumber.activeForeground": "#46583D",
    "editorCursor.foreground": "#315E26",
    "editor.selectionBackground": "#B9D7A477",
    "editor.inactiveSelectionBackground": "#C5D6BA66",
    "editor.lineHighlightBackground": "#DFE6DA",
    "editorGutter.background": "#E9EDE7",
    "editorIndentGuide.background1": "#D2DBCC",
    "editorIndentGuide.activeBackground1": "#A7B99C",
    "editorWhitespace.foreground": "#CFD8C8",
    "editorWidget.background": "#F8FAF6",
    "editorWidget.border": "#C9D4C2",
    "editorSuggestWidget.background": "#F8FAF6",
    "editorSuggestWidget.border": "#C9D4C2",
    "editorSuggestWidget.foreground": "#293426",
    "input.background": "#F8FAF6",
    "input.foreground": "#293426",
    "input.border": "#B9C8AE",
    focusBorder: "#7DA85D",
    "scrollbarSlider.background": "#98AA8A66",
    "scrollbarSlider.hoverBackground": "#718A5E88",
    "scrollbarSlider.activeBackground": "#5D774A99",
  },
};

const DARK_THEME = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "comment", foreground: "879782", fontStyle: "italic" },
    { token: "keyword", foreground: "C39BE3" },
    { token: "string", foreground: "B6D78A" },
    { token: "number", foreground: "E4B36C" },
    { token: "tag", foreground: "78C6D9" },
    { token: "attribute.name", foreground: "D7BD83" },
    { token: "type.identifier", foreground: "89C5BB" },
    { token: "delimiter", foreground: "C5D2BF" },
  ],
  colors: {
    "editor.background": "#101012",
    "editor.foreground": "#DCE7D8",
    "editorLineNumber.foreground": "#687468",
    "editorLineNumber.activeForeground": "#C2D9AA",
    "editorCursor.foreground": "#91C826",
    "editor.selectionBackground": "#91C8263D",
    "editor.inactiveSelectionBackground": "#91C82625",
    "editor.lineHighlightBackground": "#171B17",
    "editorGutter.background": "#101012",
    "editorIndentGuide.background1": "#252C25",
    "editorIndentGuide.activeBackground1": "#536C42",
    "editorWhitespace.foreground": "#303A30",
    "editorWidget.background": "#171A17",
    "editorWidget.border": "#303A30",
    "editorSuggestWidget.background": "#171A17",
    "editorSuggestWidget.border": "#303A30",
    "editorSuggestWidget.foreground": "#DCE7D8",
    "input.background": "#171A17",
    "input.foreground": "#DCE7D8",
    "input.border": "#536C42",
    focusBorder: "#91C826",
    "scrollbarSlider.background": "#4B594766",
    "scrollbarSlider.hoverBackground": "#687A6388",
    "scrollbarSlider.activeBackground": "#91C82688",
  },
};

export default function MonacoEditor({
  value,
  onChange,
  language,
  theme,
  readOnly,
  autoFocus,
  ariaLabel,
  showLineNumbers,
  path,
  topInset = 0,
  onMount,
}) {
  const handleBeforeMount = useCallback((monaco) => {
    monaco.editor.defineTheme("classfuse-light", LIGHT_THEME);
    monaco.editor.defineTheme("classfuse-dark", DARK_THEME);

    // These editors contain isolated pasted source, not a full project with
    // React's installed declaration files or the user's tsconfig. Keep
    // parser/syntax diagnostics, but suppress misleading project-type errors
    // such as "Cannot find module 'react'" and missing React.JSX declarations.
    const typescript = monaco.languages.typescript;
    const compilerOptions = {
      allowNonTsExtensions: true,
      allowJs: true,
      checkJs: false,
      jsx: typescript.JsxEmit.ReactJSX,
      target: typescript.ScriptTarget.ESNext,
      module: typescript.ModuleKind.ESNext,
      noEmit: true,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
    };
    const diagnosticsOptions = {
      noSemanticValidation: true,
      noSyntaxValidation: false,
      noSuggestionDiagnostics: true,
    };

    typescript.javascriptDefaults.setCompilerOptions(compilerOptions);
    typescript.javascriptDefaults.setDiagnosticsOptions(diagnosticsOptions);
    typescript.typescriptDefaults.setCompilerOptions(compilerOptions);
    typescript.typescriptDefaults.setDiagnosticsOptions(diagnosticsOptions);
  }, []);

  const handleMount = useCallback(
    (editor, monaco) => {
      onMount?.(editor, monaco);
      if (autoFocus && !readOnly) {
        editor.focus();
      }
    },
    [autoFocus, onMount, readOnly],
  );

  const options = {
    automaticLayout: true,
    readOnly,
    domReadOnly: readOnly,
    minimap: { enabled: false },
    lineNumbers: showLineNumbers ? "on" : "off",
    lineNumbersMinChars: showLineNumbers ? 3 : 0,
    glyphMargin: false,
    folding: showLineNumbers,
    foldingHighlight: false,
    showFoldingControls: "mouseover",
    fontSize: 13,
    lineHeight: 27,
    fontFamily: "var(--font-geist-mono), Consolas, monospace",
    fontLigatures: true,
    tabSize: 2,
    insertSpaces: true,
    detectIndentation: true,
    wordWrap: "on",
    wrappingStrategy: "advanced",
    scrollBeyondLastLine: false,
    scrollBeyondLastColumn: 3,
    smoothScrolling: true,
    renderLineHighlight: readOnly ? "line" : "gutter",
    matchBrackets: "always",
    bracketPairColorization: { enabled: true },
    selectionHighlight: true,
    occurrencesHighlight: "off",
    overviewRulerBorder: false,
    hideCursorInOverviewRuler: true,
    renderWhitespace: "selection",
    cursorBlinking: readOnly ? "solid" : "smooth",
    cursorStyle: "line",
    contextmenu: true,
    quickSuggestions: !readOnly,
    suggestOnTriggerCharacters: !readOnly,
    padding: { top: 12 + topInset, bottom: 12 },
    scrollbar: {
      vertical: "auto",
      horizontal: "auto",
      verticalScrollbarSize: 8,
      horizontalScrollbarSize: 8,
      alwaysConsumeMouseWheel: false,
    },
  };

  return (
    <Editor
      width="100%"
      height="100%"
      language={language}
      path={path}
      theme={theme}
      value={value}
      onChange={(nextValue) => onChange?.(nextValue ?? "")}
      beforeMount={handleBeforeMount}
      onMount={handleMount}
      options={options}
      loading={
        <div className="flex h-full min-h-[350px] items-center justify-center bg-editor text-[11px] text-editor-text-muted dark:bg-dark-editor dark:text-dark-editor-text-muted">
          Initializing Monaco...
        </div>
      }
      aria-label={ariaLabel}
    />
  );
}

"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
const FormatterDraftContext = createContext(null);
export function useFormatterDraft() {
  const context = useContext(FormatterDraftContext);
  if (!context) throw new Error("useFormatterDraft must be used within FormatterDraftProvider.");
  return context;
}
export default function FormatterDraftProvider({ children }) {
  const [input, setInput] = useState("");
  const [parser, setParser] = useState("jsx");
  const [componentSortEnabled, setComponentSortEnabled] = useState(false);
  const [componentRemoveDuplicates, setComponentRemoveDuplicates] = useState(false);
  const [restoreNotice, setRestoreNotice] = useState("");
  const clearDraft = useCallback(() => {
    setInput("");
    setParser("jsx");
    setComponentSortEnabled(false);
    setComponentRemoveDuplicates(false);
    setRestoreNotice("");
  }, []);
  const value = useMemo(() => ({
    input, setInput, parser, setParser, componentSortEnabled, setComponentSortEnabled,
    componentRemoveDuplicates, setComponentRemoveDuplicates, restoreNotice, setRestoreNotice, clearDraft,
  }), [input, parser, componentSortEnabled, componentRemoveDuplicates, restoreNotice, clearDraft]);
  return <FormatterDraftContext.Provider value={value}>{children}</FormatterDraftContext.Provider>;
}

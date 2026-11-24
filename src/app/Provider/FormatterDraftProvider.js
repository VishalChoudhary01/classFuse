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
  const [sortEnabled, setSortEnabled] = useState(false);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [restoreNotice, setRestoreNotice] = useState("");
  const clearDraft = useCallback(() => {
    setInput("");
    setParser("jsx");
    setSortEnabled(false);
    setRemoveDuplicates(false);
    setRestoreNotice("");
  }, []);
  const value = useMemo(() => ({
    input, setInput, parser, setParser, sortEnabled, setSortEnabled,
    removeDuplicates, setRemoveDuplicates, restoreNotice, setRestoreNotice, clearDraft,
  }), [input, parser, sortEnabled, removeDuplicates, restoreNotice, clearDraft]);
  return <FormatterDraftContext.Provider value={value}>{children}</FormatterDraftContext.Provider>;
}

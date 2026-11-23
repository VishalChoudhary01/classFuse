"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const FormatterDraftContext = createContext(null);

export function useFormatterDraft() {
  const context = useContext(FormatterDraftContext);

  if (!context) {
    throw new Error(
      "useFormatterDraft must be used within FormatterDraftProvider.",
    );
  }

  return context;
}

export default function FormatterDraftProvider({ children }) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("component");
  const [parser, setParser] = useState("jsx");
  const [sortEnabled, setSortEnabled] = useState(false);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [componentSortEnabled, setComponentSortEnabled] = useState(false);
  const [componentRemoveDuplicates, setComponentRemoveDuplicates] =
    useState(false);

  const clearDraft = useCallback(() => {
    setInput("");
    setMode("component");
    setParser("jsx");
    setSortEnabled(false);
    setRemoveDuplicates(false);
    setComponentSortEnabled(false);
    setComponentRemoveDuplicates(false);
  }, []);

  const value = useMemo(
    () => ({
      input,
      setInput,
      mode,
      setMode,
      parser,
      setParser,
      sortEnabled,
      setSortEnabled,
      removeDuplicates,
      setRemoveDuplicates,
      componentSortEnabled,
      setComponentSortEnabled,
      componentRemoveDuplicates,
      setComponentRemoveDuplicates,
      clearDraft,
    }),
    [
      input,
      mode,
      parser,
      sortEnabled,
      removeDuplicates,
      componentSortEnabled,
      componentRemoveDuplicates,
      clearDraft,
    ],
  );

  return (
    <FormatterDraftContext.Provider value={value}>
      {children}
    </FormatterDraftContext.Provider>
  );
}

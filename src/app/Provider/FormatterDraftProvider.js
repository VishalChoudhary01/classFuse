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
            "useFormatterDraft must be used within FormatterDraftProvider."
        );
    }

    return context;
}

export default function FormatterDraftProvider({ children }) {
    const [input, setInput] = useState("");
    const [sortEnabled, setSortEnabled] = useState(false);
    const [removeDuplicates, setRemoveDuplicates] = useState(false);

    const clearDraft = useCallback(() => {
        setInput("");
        setSortEnabled(false);
        setRemoveDuplicates(false);
    }, []);

    const value = useMemo(
        () => ({
            input,
            setInput,
            sortEnabled,
            setSortEnabled,
            removeDuplicates,
            setRemoveDuplicates,
            clearDraft,
        }),
        [
            input,
            sortEnabled,
            removeDuplicates,
            clearDraft,
        ]
    );

    return (
        <FormatterDraftContext.Provider value={value}>
            {children}
        </FormatterDraftContext.Provider>
    );
}

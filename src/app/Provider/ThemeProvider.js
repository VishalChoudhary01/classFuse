"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [darkMode, setDarkMode] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Read saved/system theme ONLY in browser
    useEffect(() => {
        const savedTheme = localStorage.getItem(
            "classfuse-theme"
        );

        let shouldUseDark = false;

        if (savedTheme) {
            shouldUseDark = savedTheme === "dark";
        } else {
            shouldUseDark = window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;
        }

        setDarkMode(shouldUseDark);

        document.documentElement.classList.toggle(
            "dark",
            shouldUseDark
        );

        setMounted(true);
    }, []);

    // Change theme
    const toggleTheme = () => {
        const newTheme = !darkMode;

        setDarkMode(newTheme);

        localStorage.setItem(
            "classfuse-theme",
            newTheme ? "dark" : "light"
        );

        document.documentElement.classList.toggle(
            "dark",
            newTheme
        );
    };

    return (
        <ThemeContext.Provider
            value={{
                darkMode,
                toggleTheme,
                mounted,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useTheme must be used inside ThemeProvider"
        );
    }

    return context;
}
"use client";

import React from "react";
import { SessionProvider } from "next-auth/react";

import { ThemeProvider } from "@/app/Provider/ThemeProvider";
import SmoothScroll from "@/app/Provider/scrollProvider/SmoothScroll";
import TransitionProvider from "@/app/Provider/TransitionProvider";
import AuthModalProvider from "@/app/components/auth/AuthModalProvider";
import FormatterDraftProvider from "@/app/Provider/FormatterDraftProvider";

const AppProvider = ({ children }) => {
    return (
        <SessionProvider>
            <FormatterDraftProvider>
                <AuthModalProvider>
                    <TransitionProvider>
                        <ThemeProvider>
                            <SmoothScroll>
                                {children}
                            </SmoothScroll>
                        </ThemeProvider>
                    </TransitionProvider>
                </AuthModalProvider>
            </FormatterDraftProvider>
        </SessionProvider>
    );
};

export default AppProvider;

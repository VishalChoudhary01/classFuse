"use client";

import React from "react";
import { SessionProvider } from "next-auth/react";

import { ThemeProvider } from "@/app/Provider/ThemeProvider";
import SmoothScroll from "@/app/Provider/scrollProvider/SmoothScroll";
import TransitionProvider from "@/app/Provider/TransitionProvider";
import AuthModalProvider from "@/app/components/auth/AuthModalProvider";

const AppProvider = ({ children }) => {
    return (
        <SessionProvider>
            <AuthModalProvider>
                <TransitionProvider>
                    <ThemeProvider>
                        <SmoothScroll>
                            {children}
                        </SmoothScroll>
                    </ThemeProvider>
                </TransitionProvider>
            </AuthModalProvider>
        </SessionProvider>
    );
};

export default AppProvider;

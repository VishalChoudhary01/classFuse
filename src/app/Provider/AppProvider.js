


"use client"
import React from 'react'
import { ThemeProvider } from "@/app/Provider/ThemeProvider";
import SmoothScroll from "@/app/Provider/scrollProvider/SmoothScroll";
import TransitionProvider from "@/app/Provider/TransitionProvider";

const AppProvider = ({ children }) => {
    return (
        <TransitionProvider>
            <ThemeProvider>
                <SmoothScroll>
                    {children}
                </SmoothScroll>
            </ThemeProvider>
        </TransitionProvider>
    )
}

export default AppProvider
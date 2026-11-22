"use client";

import { SessionProvider } from "next-auth/react";
import AuthModalProvider from "@/app/components/auth/AuthModalProvider";
import FormatterDraftProvider from "@/app/Provider/FormatterDraftProvider";
import SmoothScroll from "@/app/Provider/scrollProvider/SmoothScroll";
import { ThemeProvider } from "@/app/Provider/ThemeProvider";
import TransitionProvider from "@/app/Provider/TransitionProvider";

const AppProvider = ({ children }) => {
  return (
    <SessionProvider>
      <FormatterDraftProvider>
        <AuthModalProvider>
          <TransitionProvider>
            <ThemeProvider>
              <SmoothScroll>{children}</SmoothScroll>
            </ThemeProvider>
          </TransitionProvider>
        </AuthModalProvider>
      </FormatterDraftProvider>
    </SessionProvider>
  );
};

export default AppProvider;

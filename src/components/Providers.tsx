"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "next-themes"; // Example provider
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import { useLocale } from "next-intl";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/locales";

const queryClient = new QueryClient();

interface ProvidersProps {
  messages: AbstractIntlMessages;
  children: ReactNode;
}

export function Providers({ children, messages }: ProvidersProps) {
  const locale = useLocale();

  if (!locales.includes(locale as any)) {
    notFound();
  }
  return (
    <ThemeProvider attribute="class">
      <NextIntlClientProvider locale={locale} messages={messages}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}

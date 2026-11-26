import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toast";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { Suspense } from "react";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";

import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import FullPageLoader from "@/components/shared/Loading/FullPageLoader";
import AuthGuard from "@/components/shared/auth/access-token"
// Static on purpose: reading `params` in generateMetadata() blocks prefetching
// under cacheComponents. The title is language-neutral for that reason.
export const metadata: Metadata = {
  title: "PharmaLink Dashboard",
  description: "Platform management dashboard",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div
        lang={locale}
        dir={direction}
        className="min-h-screen"
      >
        <Toaster>
          <Suspense fallback={<FullPageLoader />}>
            <AuthGuard>{children}</AuthGuard>
          </Suspense>
        </Toaster>
        
      </div>
    </NextIntlClientProvider>
  );
}

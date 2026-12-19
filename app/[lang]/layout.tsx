import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import NavLink from "@/app/components/NavLink";
import Link from "next/link";
import "../globals.css";
import AuthStatus from "@/app/components/AuthStatus";
import LanguageSwitcher from "@/app/components/LanguageSwitcher";
import ErrorMessagesProvider from "@/app/i18n/ErrorMessagesProvider";
import { languageConfig, supportedLanguages } from "@/app/i18n/locales";
import { getRouteContext } from "@/app/i18n/routeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return supportedLanguages.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { messages } = await getRouteContext();

  return {
    title: messages.layout.title,
    description: messages.layout.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { messages, routes, locale, language } = await getRouteContext();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
          <div className="mx-auto flex w-full max-w-2xl items-start gap-2 px-6 py-4 md:items-center">
            <div className="flex min-w-0 flex-1 flex-col md:flex-row md:items-center md:justify-between md:gap-4">
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                <Link href={routes.home}>{messages.layout.title}</Link>
              </h1>
              <nav className="flex flex-wrap items-start gap-1 md:items-center md:gap-2">
                <NavLink
                  href={routes.pokemon}
                >
                  {messages.common.pokemon}
                </NavLink>
                <NavLink
                  href={routes.types}
                >
                  {messages.common.types}
                </NavLink>
                <NavLink
                  href={routes.team}
                >
                  {messages.common.team}
                </NavLink>

                <Suspense fallback={<div className="h-8 w-16" />}>
                  <AuthStatus />
                </Suspense>
              </nav>
            </div>
            <Suspense fallback={<div className="h-8 w-14 shrink-0" aria-hidden="true" />}>
              <LanguageSwitcher
                language={language}
                label={messages.layout.switchLanguage(languageConfig[language].label)}
              />
            </Suspense>
          </div>
        </header>
        <ErrorMessagesProvider messages={{
          heading: messages.errors.heading,
          description: messages.errors.description,
          retry: messages.errors.retry,
        }}>
          {children}
        </ErrorMessagesProvider>
        <footer className="mt-auto border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-zinc-500 sm:flex-row dark:text-zinc-400">
            <p>
              {messages.layout.dataFrom}{" "}
              <a
                href="https://pokeapi.co"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
              >
                PokéAPI
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import NavLink from "./components/NavLink";
import Link from "next/link";
import "./globals.css";
import AuthStatus from "./components/AuthStatus";
import { defaultLocale, getMessages } from "@/app/i18n";
import ErrorMessagesProvider from "@/app/i18n/ErrorMessagesProvider";
import { routes } from "@/app/lib/routes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateMetadata(): Metadata {
  const messages = getMessages();

  return {
    title: messages.layout.title,
    description: messages.layout.description,
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  const messages = getMessages();

  return (
    <html
      lang={defaultLocale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
          <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-6 py-4">
            <div className="flex flex-col md:w-full md:justify-between md:flex-row md:items-center md:gap-4">
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                <Link href={routes.home}>{messages.layout.title}</Link>
              </h1>
              <nav className="flex items-start md:items-center gap-1 md:gap-2">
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

import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import NavLink from "./components/NavLink";
import Link from "next/link";
import "./globals.css";
import AuthStatus from "./components/AuthStatus";
import { defaultLocale, en } from "@/app/i18n/en";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: en.layout.title,
  description: en.layout.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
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
                <Link href="/">{en.layout.title}</Link>
              </h1>
              <nav className="flex items-start md:items-center gap-1 md:gap-2">
                <NavLink
                  href="/pokemon"
                >
                  {en.common.pokemon}
                </NavLink>
                <NavLink
                  href="/types"
                >
                  {en.common.types}
                </NavLink>
                <NavLink
                  href="/team"
                >
                  {en.common.team}
                </NavLink>

                <Suspense fallback={<div className="h-8 w-16" />}>
                  <AuthStatus />
                </Suspense>
              </nav>
            </div>
            
          </div>
        </header>
        {children}
        <footer className="mt-auto border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-zinc-500 sm:flex-row dark:text-zinc-400">
            <p>
              {en.layout.dataFrom}{" "}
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

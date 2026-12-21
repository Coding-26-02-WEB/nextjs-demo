import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { getRoutes } from "@/app/lib/routes";
import { getMessages } from "./index";
import { isLanguage, languageConfig } from "./locales";

export async function getRouteContext() {
    const language = await lang();
    if (!isLanguage(language)) notFound();

    const { locale } = languageConfig[language];
    return {
        language,
        locale,
        messages: getMessages(locale),
        routes: getRoutes(language),
    };
}

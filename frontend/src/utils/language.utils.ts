import { Composer } from "vue-i18n";
import { LanguageType } from "../types/language.type";

const STORAGE_KEY = "language";

export class LanguageUtils {
    private static localeRef: Composer["locale"];

    constructor(localeRef: Composer["locale"]) {
        LanguageUtils.localeRef = localeRef;
    }

    public static setLanguage = (language: LanguageType | "system"): void => {
        const resolvedLanguage =
            language === "system" ? this.resolveSystemLanguage() : language;

        this.localeRef.value = resolvedLanguage;
        localStorage.setItem(STORAGE_KEY, resolvedLanguage);
    };

    public static getLanguage = (): string => {
        return this.localeRef.value;
    };

    public static initLanguage = (fallback: LanguageType = "en"): void => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            this.localeRef.value = saved;
            return;
        }
        this.setLanguage("system");
        if (!this.localeRef.value) {
            this.localeRef.value = fallback;
        }
    };

    private static resolveSystemLanguage = (): string => {
        const browserLang = navigator.language || "en";
        return browserLang.split("-")[0];
    };
}
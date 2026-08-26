import {LanguageType} from "../types/language.type";
import {useI18n} from "vue-i18n";

export function useLanguage() {
    const {locale} = useI18n();

    const setLanguage = (language: LanguageType | 'system') => {
        if(language==='system'){
            locale.value=navigator.language;
        }
        else{
            locale.value=language
        }
        localStorage.setItem('language', locale.value);
    }

    const getLanguage = () => {
        return locale.value;
    }

    return {
        setLanguage,
        getLanguage
    }
}